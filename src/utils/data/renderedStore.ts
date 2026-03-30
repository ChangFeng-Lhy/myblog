
import { defineStore } from "pinia"
import { markRaw } from "vue"

interface CodeInfo { 
    code: string,
    language: string
}

export const useRenderedStore = defineStore('rendered', {
    state: (): { 
        codeList: CodeInfo[], codeIndex: number,headerIndex:number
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
        getListLength:(state):number => state.codeList.length,
    },
    actions: {
        setCodeList(codeList:CodeInfo[]){
            this.codeIndex = 0
            this.codeList = codeList
        },
        addCode(value:CodeInfo){
            this.codeList.push(value)
            return this.codeList.length - 1
        }
    },
})
