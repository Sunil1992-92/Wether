import "../node_modules/bootstrap-icons/font/bootstrap-icons.css"
import "../node_modules/bootstrap/dist/css/bootstrap.css"
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Search_Demo } from "./components/search_demo.jsx"
import { Search_Demo_InsertationEffect } from "./Custom_Hook/useLayoutHook.jsx"
import { Conditional_Rendering } from "./components/Formik_Component/conditional_rendering.jsx"
import { Form_Demo_UseRef } from "./components/Form_Demo/Form_Demo_UseRef.jsx"
import { Routing } from "./Custom_Hook/routing.jsx"
import { WeatherIndex } from "./weather_app/weathe_index.jsx"
import { FakeStoreIndex_Context } from "./fakeStoreAppusingContext/fakestoreindexContext.jsx"
import { Reducer_Demo } from "./Reducer/reducer.jsx"
import { Demo_Components } from "./components/Class_Components/class_components.jsx"
import { DemoClassEvent } from "./components/Class_Components/class_event_bind.jsx"
import { DemoApiClass } from "./components/Class_Components/ApibyClass.jsx"
import { DemoToolBoX } from "./components/Class_Components/Toolbox_DemoComponent.jsx"
import { Session_Demo } from "./sessionDemo.jsx"
import { DummyDataIndexContext } from "./DummyDataUsingContextAPI/dummydatacontextIndex.jsx"
import { WetherIndex } from "./WetherAppUningContext/wetherContextIndex.jsx"
import { DataAccessGrid } from "./controlled_componenet/data_grid.jsx"
import { SmartPhoneIndex } from "./SmartPhoneApp/SmartPhoneIndex.jsx"
import { TutorialIndex } from "./Tutorial_Routnig/tutorialIndex.jsx"
import { Dummy_Index } from "./Demy_Json_Using_Routing/Dummy_Index.jsx"
import { Logo_Animation } from "./components/Mouse_Up_Down_event/mouse_updow.jsx"
import { Amezon_Carousal_Demo } from "./components/Carousal_Demo/amezon_Carousal.jsx"
import { CarouselDemo } from "./components/Carousal_Demo/carousal_demo.jsx"
import { Conditional_Rendering_Copmonent } from "./components/Formik_Component/conditinal_rendering1.jsx"
import { Form_Validation } from "./components/Form_validation/form_validation.jsx"
import { Input_State_Validation } from "./components/Form_validation/Input_state_Validation.jsx"

createRoot(document.getElementById('root')).render(
  
    <StrictMode>


        <WetherIndex/>

  

     </StrictMode>
)
