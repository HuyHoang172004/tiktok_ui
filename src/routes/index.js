import Home from "~/pages/Home";
import Following from "~/pages/Following";
import Upload from "~/pages/Upload";
import HeaderOnly from "~/Component/layout/headerOnly";
import SignIn from "~/pages/SignIn";

export const publicRoutes = [
    { path: '/', component: Home },
    { path: '/following', component: Following },
    { path: '/upload', component: Upload, layout: HeaderOnly },
    { path: '/signIn', component: SignIn, layout: null }
]

export const privateRoutes = [

]