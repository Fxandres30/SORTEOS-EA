import React, { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { SocialButtons } from "@/components/SocialButtons";

export default function App() {
  const [tickets, setTickets] = useState(1);
  const [totalTickets, setTotalTickets] = useState(500);
  const [soldTickets, setSoldTickets] = useState(250);
  const [modalOpen, setModalOpen] = useState(false);

  const handleIncrease = () => {
    if (tickets < 500) setTickets(tickets + 1);
  };

  const handleDecrease = () => {
    if (tickets > 1) setTickets(tickets - 1);
  };

  const handlePurchase = () => {
    alert(`Compraste ${tickets} boletos`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-center mb-4">¡Participa en el Sorteo!</h1>
      <img src="/sorteo-image.jpg" alt="Sorteo" className="w-full max-w-md mb-4 rounded-lg" />
      
      <Progress value={(soldTickets / totalTickets) * 100} className="w-full max-w-md mb-4" />
      <p className="text-gray-700 mb-4">Boletos vendidos: {soldTickets} / {totalTickets}</p>
      
      <div className="flex items-center space-x-4 mb-4">
        <Button onClick={handleDecrease} className="bg-red-500">-</Button>
        <span className="text-lg font-semibold">{tickets}</span>
        <Button onClick={handleIncrease} className="bg-green-500">+</Button>
      </div>
      
      <Button onClick={handlePurchase} className="bg-blue-600 text-white">Comprar Boletos</Button>
      
      <Button onClick={() => setModalOpen(true)} className="mt-4">Ver Información</Button>
      
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <h2 className="text-xl font-semibold">Detalles del Sorteo</h2>
        <p>Fecha del sorteo: 10 de junio</p>
        <p>Premio mayor: $10,000</p>
        <Button onClick={() => setModalOpen(false)} className="mt-4">Cerrar</Button>
      </Modal>
      
      <SocialButtons />
    </div>
  );
}
