import Banner from "./component/conten/page";
import Footerhome from "./component/footerhome/page";
import Navbar from "./component/navbar/page";
import ProgramHome from "./component/programUnggulan/page";
import Tentangkamihome from "./component/tentangkami/page";
import Timdokter from "./component/timdokter/page";

export default function Home() {
  return (
    <div className="bg-[#FFD476] min-h-screen">
      {/* <Button/> */}
      <Navbar />
      <Banner/>
      <Tentangkamihome/>
      <Timdokter/>
      <ProgramHome/>
      <Footerhome/>
    </div>
  );
}
