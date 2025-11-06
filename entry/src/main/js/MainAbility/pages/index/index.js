import Router from '@system.router';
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
        isUpdating: false,
    },

    onInit() {
        console.info('Index page initialized')
        this.loadFromStorage()

        // Update distances every 10 seconds
        var that = this
        this.updateInterval = setInterval(function() {
            if (that.locations.length > 0) {
                that.updateDistances()
            }
        }, 10000) // In milliseconds
    },

    onDestroy() {
        // Clear interval on page destroy
        if (this.updateInterval) {
            clearInterval(this.updateInterval)
        }
    },

    onShow() {
        //Reload from storage on page show
        this.loadFromStorage()
    },

    addLocation() {
        Router.replace({ uri: 'pages/addLocation/addLocation' })
    },

    loadFromStorage() {
        var that = this
        that.locations = []
        var loaded = []
        var count = 0
        var keys = []

        //Load function for outer scope
        function loadOne(locationKey) {
            Storage.get({
                key: locationKey,
                success: function (locationData) {
                    try {
                        // Parsing this structure: 'name|lat|lng'
                        var parts = locationData.split('|')

                        // Extract id from key: 'loc_1' -> '1'
                        var idStr = locationKey.substring(4)
                        var idNum = idStr - 0

                        var location = {
                            id: idNum,
                            name: parts[0],
                            latitude: parts[1] - 0, // '- 0' is to convert it to num
                            longitude: parts[2] - 0, // '- 0' is to convert it to num
                            distance: null,
                            distanceText: '--'
                        }

                        loaded.push(location)
                        count++

                        if (count === keys.length) {
                            that.locations = loaded
                            if (loaded.length > 0) {
                                that.updateDistances()
                            }
                        }
                    } catch (e) {
                        console.error('Error in loadOne: ' + e)
                    }
                },
                fail: function () {
                    console.error('Failed to load: ' + locationKey)
                    count++
                    if (count === keys.length) {
                        that.locations = loaded
                    }
                }
            })
        }

        // Load location keys
        Storage.get({
            key: 'locationKeys',
            success: function (data) {
                if (!data || data === '') {
                    return
                }

                keys = data.split(',')

                var idx = 0
                for (idx = 0; idx < keys.length; idx++) {
                    loadOne(keys[idx])
                }
            },
            fail: function () {
                console.info('No locations stored')
            }
        })

        // Load next id
        Storage.get({
            key: 'nextId',
            success: function (data) {
                if (data) {
                    that.nextId = data - 0
                }
            }
        })
    },

    updateDistances() {
        var that = this
        that.isUpdating = true
        console.info('Update distances called')

        Geolocation.getLocation({
            success: function(data){
                that.currentLatitude = data.latitude
                that.currentLongitude = data.longitude

                console.info('-----')
                console.info(data)
                console.info('-----')

                var updatedLocations = []
                var i = 0
                for (i = 0; i < that.locations.length; i++) {
                    var loc = that.locations[i]
                    var distance = calculateDistance(
                        that.currentLatitude,
                        that.currentLongitude,
                        loc.latitude,
                        loc.longitude,
                    )
                    var formattedDistance = formatDistance(distance)

                    updatedLocations.push({
                        id: loc.id,
                        name: loc.name,
                        latitude: loc.latitude,
                        longitude: loc.longitude,
                        distance: distance,
                        distanceText: formattedDistance
                    })
                }

                // Sort by distance
                updatedLocations.sort(function(a,b){return a.distance - b.distance})
                that.locations = updatedLocations
                console.info('Distances updated')

                setTimeout(function(){
                    that.isUpdating = false
                }, 600)
            },
            fail: function(data, code){
                console.error('Geolocation failed')
                console.error(data)
                console.error(code)
                that.isUpdating = false
            }
        })
    },

    deleteLocation(id){
        var that= this
        var key = 'loc_' + id

        Storage.delete({
            key:key,
            success: function(){
                console.info('Deleted: ' + key)

                // Update the keys
                Storage.get({
                    key: 'locationKeys',
                    success: function(data){
                        var keys = data.split(',')
                        var newKeys = []

                        var i = 0
                        for (i = 0; i < keys.length; i++) {
                            if(keys[i] !== key){
                                newKeys.push(keys[i])
                            }
                        }

                        var newKeysString = newKeys.join(',')

                        Storage.set({
                            key: 'locationKeys',
                            value: newKeysString,
                            success: function(){
                                var newLocations = []
                                var i = 0
                                for (i = 0; i < that.locations.length; i++) {
                                    if(that.locations[i].id !== id){
                                        newLocations.push(that.locations[i])
                                    }
                                }
                                that.locations = newLocations
                            }
                        })
                    }
                })
            }
        })
    }
}
