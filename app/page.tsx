import Header from "@/components/Header";
import Nav from "@/components/Nav";
import Section1 from "@/components/section1";
import {ReactLenis} from 'lenis/react'

export default function Home(){
  return (
    <>
    <ReactLenis root>
    <Nav/>
    <Header/>
    <Section1/>
    </ReactLenis>
    </>
  );
}