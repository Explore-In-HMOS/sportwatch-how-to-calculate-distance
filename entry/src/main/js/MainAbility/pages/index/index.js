import Router from '@ohos.router';
import Storage from '@system.storage';
import Geolocation from '@system.geolocation';
import { calculateDistance, formatDistance } from '../../common/distance';

export default {
    data: {
        locations: [],
        currentLatitude: null,
        currentLongitude: null,
        nextId: 1,
        updateInterval: null,
        isUpdating: false
    },

    onInit() {
        console.info('Index page initialized')
        this.loadFromStorage()

        // Update distances every 10 seconds
        this.updateInterval = setInterval(() => {
            if (this.locations.length > 0) {
                this.updateDistances()
            }
        }, 10000) // In milliseconds
    },

    onDestroy() {
        // Clear interval on page destroy
        if (this.updateInterval) {
            clearInterval(this.updateInterval)
        }
    },

    async loadFromStorage() {
        this.locations = []

        const keyList = await this.getStorageValue('locationKeys')
        if(!keyList) {
            return
        }

        const keys = keyList.split(',').filter(Boolean)
        const loaded = await Promise.all(keys.map((locationKey) =>this.loadLocation(locationKey)))

        this.locations = loaded.filter(Boolean)
        if(this.locations.length > 0) {
            this.updateDistances()
        }

        const nextId = await this.getStorageValue('nextId')
        if(nextId) {
            this.nextId = Number(nextId)
        }
    },

    getStorageValue(key) {
        return new Promise((resolve) => {
            Storage.get({
                key: key,
                success: (data) => resolve(data),
                fail: ()=> resolve(null)
            })
        })
    },

    loadLocation(locationKey) {
        return new Promise((resolve) => {
            Storage.get({
                key: locationKey,
                success: (locationData) => {
                    try {
                        const parts = locationData.split('|')
                        const idNum = Number(locationKey.substring(4))

                        resolve({
                            id: idNum,
                            name: parts[0],
                            latitude: Number(parts[1]),
                            longitude: Number(parts[2]),
                            distance: null,
                            distanceText: '--'
                        })
                    } catch (e) {
                        console.error('Error in loadLocation')
                        resolve(null)
                    }
                },
                fail: () => {
                    console.error('Failed to Load')
                    resolve(null)
                }
            })
        })
    },

    onShow() {
        //Reload from storage on page show
        this.loadFromStorage()
    },

    addLocation() {
        Router.replace({
            uri: 'pages/addLocation/addLocation'
        })
    },

    updateDistances() {
        //Trigger animation
        this.isUpdating = true

        Geolocation.getLocation({
            success: (data) => {
                this.currentLatitude = data.latitude
                this.currentLongitude = data.longitude

                const updatedLocations = this.locations.map((loc) => {
                    const distance = calculateDistance(
                        this.currentLatitude,
                        this.currentLongitude,
                        loc.latitude,
                        loc.longitude
                    )
                    return {
                        id: loc.id,
                        name: loc.name,
                        latitude: loc.latitude,
                        longitude: loc.longitude,
                        distance: distance,
                        distanceText: formatDistance(distance)
                    }
                })
                
                // Sort by distance
                updatedLocations.sort((a,b) => a.distance - b.distance)
                
                // Update local display
                this.locations = updatedLocations
                
                console.info('Distances updated')
                
                // Reset animation after completed
                setTimeout(() => {
                    this.isUpdating =false
                }, 600)
            },
            fail: () => {
                console.error('Geolocation failed')
                this.isUpdating = false
            }
        })
    },
    
    async deleteLocation(id){
        const key = `loc${id}`
        
        await new Promise((resolve) => {
            Storage.delete({ key:key, success: resolve, fail: resolve})
        })
        console.info('Deleted location')
        
        const keysValue = await this.getStorageValue('locationsKeys')
        if(!keysValue) {
            this.locations = this.locations.filter((loc) => loc.id !== id)
            return
        }
        
        const updatedKeys = keysValue.split(',').filter((entry) => entry !== key)
        await new Promise((resolve) => {
            Storage.set({ key:'locationKeys', value: updatedKeys.join(','), success: resolve, fail: resolve})
        })
        
        this.locations = this.locations.filter((loc) => loc.id !== id)
    }
}
