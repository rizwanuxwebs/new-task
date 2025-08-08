import MainLayout from "../../Layouts/MainLayouts"
import Mainpage from "./Compontents/MainPage/Mainpage"


const Dashboard:React.FC = () =>  {
  return (
    <MainLayout>
    <div>
        <Mainpage></Mainpage>
    </div>
    </MainLayout>
  )
}

export default Dashboard