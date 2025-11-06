import Storage from '@system.storage';
import Geolocation from '@system.geolocation';
import Router from '@system.router';

export default {
    data: {
        statusMessage: 'Fetching Location...',
        hasCoordinates: false,
        latitude: 0,
        longitude: 0,
        locationName: '',
        nextId: 1
    },

    onInit() {
        var that = this

        //Load nextId from storage
        Storage.get({
            key: 'nextId',
            success: function (data) {
                if (data) {
                    that.nextId = data - 0
                }
                //Fetch after loading nextId
                that.fetchLocation()
            },
            fail: function () {
                //Fetch default if nextId load fails
                that.fetchLocation()
            },
        })
    },

    fetchLocation() {
        var that = this

        Geolocation.getLocation({
            success: function (data) {
                that.latitude = data.latitude
                that.longitude = data.longitude
                that.hasCoordinates = true
                that.statusMessage = 'Location acquired!'
                that.locationName = 'Location ' + that.nextId
            },
            fail: function () {
                that.statusMessage = 'Failed to get location'
                console.error('Geolocation failed.')
            },
        })
    },

    updateName(e) {
        this.locationName = e.value
    },

    saveLocation() {
        console.info('Save location called')
        if (!this.hasCoordinates) {
            this.statusMessage = 'No coordinates to save'
            return
        }

        var that = this
        var id = that.nextId
        var key = 'loc_' + id
        var name = that.locationName || ('Location ' + id)
        var data = name + '|' + that.latitude + '|' + that.longitude

        //Location count limit check (max 10 locations)
        Storage.get({
            key: 'locationKeys',
            success: function (existingKeys) {
                if (existingKeys) {
                    var keyCount = existingKeys.split(',').length
                    if (keyCount >= 10) {
                        that.statusMessage = 'Maximum 10 locations allowed'
                        return
                    }
                }

                //Save the location
                that.saveToStorage(key, data, id, existingKeys)
            },
            fail: function () {
                //First location case. No limit check needed
                that.saveToStorage(key, data, id, null)
            }
        })
    },

    saveToStorage(key, data, id, existingKeys) {
        Storage.set({
            key: key,
            value: data,
            success: function() {
                console.info('Saved location: ' + key)
                var newKeys = existingKeys ? existingKeys + ',' + key : key

                Storage.set({
                    key: 'locationKeys',
                    value: newKeys,
                    success: function() {
                        //Save nextId
                        Storage.set({
                            key: 'nextId',
                            value: String(id + 1),
                            success: function () {
                                Router.replace({ uri: 'pages/index/index' })
                            }
                        })
                    },
                })
            },
            fail: function(data, code){
                console.error(data)
                console.error(code)
            }
        })
    },

    cancelAdd() {
        Router.replace({ uri: 'pages/index/index' })
    }
}
