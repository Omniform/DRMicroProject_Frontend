const baseUri = "https://drmicroprojectrest20260413121117-fvdsazcwd3ffgqb4.norwayeast-01.azurewebsites.net/api/Albums"

Vue.createApp({
    data(){
        return{
            albums: [],
            album: null,

        }
    },
    async created() {
        console.log("created method called")
        this.getAllAlbums(baseUri)

    },
    methods: {
        getAllAlbums(){
            this.getAlbums(baseUri)
        },
        async getAlbums(uri) {
            try {
                console.log("Getting Albums") // <-- check values
                const response = await axios.get(uri);
                console.log("Response:", response.data) // <-- check what comes back
                this.albums = response.data
            }
            catch (ex) {
                console.log("Error:", ex.message) // <-- check error message
                this.albums = []
            }
        }
    }
}).mount("#app")