import {createMemoryHistory, createRouter,} from 'vue-router'
import Home from '../views/Home.vue'
import Tools from "../views/Tools.vue";
import About from "../views/About.vue";
import Article from "../views/Article.vue";
import Archive from "../views/Archive.vue";
import FriendLink from "../views/FriendLink.vue";

const routes = [
    {
        path: '/',
        component: Home
    },
    {
      path: '/article',
      component: Article
    },
    {
        path: '/tools',
        component: Tools
    },
    {
      path: '/archive',
      component: Archive
    },
    {
      path: '/friendLink',
      component: FriendLink
    },
    {
        path: '/about',
        component: About
    }
]

const router = createRouter({
    history: createMemoryHistory(),
    routes
})


export default router