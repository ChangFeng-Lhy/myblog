
import { defineStore } from "pinia"
import { markRaw } from "vue"

export const useRenderedStore = defineStore('rendered', {
    state: (): { 
        codeList: string[], codeIndex: number,headerIndex:number
    } => ({ 
        codeList: markRaw([]),   // 代码列表
        codeIndex: 0,   // 代码索引
        headerIndex:0, // 标题索引
    }),
    getters: {
        getCode: (state) => {
            return (index:number) => {
                if(index >= state.codeList.length) return null
                return state.codeList[index]
            }
        },
        getCodeIndex:(state):number => state.codeIndex++,
        getListLength:(state):number => state.codeList.length,
    },
    actions: {
        setCodeList(codeList:string[]){
            this.codeIndex = 0
            this.codeList = codeList
        },
        addCode(value:string){
            this.codeList.push(value)
        }
    },
})
