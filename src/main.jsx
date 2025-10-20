import App from "@/App.jsx"
import { store, persistor } from "@/app/store"
import "@/assets/styles/reset.css"
import "@/assets/styles/common.css"
import "@/assets/styles/book.css"
import "@/assets/styles/order.css"
import "@/assets/styles/user.css"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"
import { PersistGate } from "redux-persist/integration/react"
// swiper
import "swiper/css"
import "swiper/css/pagination"
// skeleton
import 'react-loading-skeleton/dist/skeleton.css'

ReactDOM.createRoot(document.querySelector("#root")).render(
	<Provider store={ store }>
		<PersistGate loading={null} persistor={persistor} onBeforeLift={() => {
    // rehydration 끝난 뒤 실행됨
    console.log("Persist ok")}}>
			<App />
		</PersistGate>
	</Provider>
)
