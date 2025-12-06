import { Card } from "@/components/card";
import { useCounter } from "@/store/counterStore";

export default function Explore(){
    const counter = useCounter();
    return (
      <>
        <Card title="Kart Başlığı" />
        <Card title="İkinci Kart" />
      </>
    );
}