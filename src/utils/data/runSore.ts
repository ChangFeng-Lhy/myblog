import { defineStore } from "pinia"
import type { Post } from "../../logic/readDocs"

export const useRunStore = defineStore('rundatastore', {
    state: ():{
        curPost:Post | null
    }=>({
        curPost:null
    }),
    getters: {
    },
    actions: {
    },
})
