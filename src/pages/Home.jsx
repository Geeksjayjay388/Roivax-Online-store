import Navbar from "../components/Navbar";
import Showcase from "../components/Showcase";

function Home(){
return(
    <main>
        <Navbar/>
        <Showcase/>
        <h1 className="text-7xl font-extrabold">hi</h1>
    </main>
);
};
console.log("Home component loaded");
export default Home;