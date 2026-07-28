(
    function () {
        function Vue(options) {
            this._init(options)
        }
        Vue.prototype._init = function (options) {
            console.log('init', options)
        }


        window.Vue = Vue
        return Vue
    }()
)