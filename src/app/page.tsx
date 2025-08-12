// "use client";
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import React, { useState, useEffect } from "react";
// import { ShoppingBag, Store, ArrowRight, Sparkles, TrendingUp, Users, Zap } from "lucide-react";

// export default function Landing({ onChoose = (type: any) => console.log(`Selected: ${type}`) }) {
//   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
//   const [activeCard, setActiveCard] = useState<string | null>(null);

//   useEffect(() => {
//     const handleMouseMove = (e: { clientX: any; clientY: any; }) => {
//       setMousePos({ x: e.clientX, y: e.clientY });
//     };
//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   interface CardHoverEffectProps {
//     children: React.ReactNode;
//     cardType: string;
//     gradient: string;
//   }

//   const CardHoverEffect = ({ children, cardType, gradient }: CardHoverEffectProps) => (
//     <div
//       className={`group relative overflow-hidden rounded-3xl transition-all duration-500 cursor-pointer ${
//         activeCard === cardType ? 'scale-105' : 'hover:scale-105'
//       }`}
//       onMouseEnter={() => setActiveCard(cardType)}
//       onMouseLeave={() => setActiveCard(null)}
//       onClick={() => onChoose(cardType)}
//     >
//       {/* Animated background gradient */}
//       <div className={`absolute inset-0 ${gradient} opacity-90 group-hover:opacity-100 transition-opacity duration-500`} />
      
//       {/* Floating orbs */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-xl animate-pulse" />
//         <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse delay-700" />
//         <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-white/20 rounded-full blur-lg animate-bounce delay-300" />
//       </div>
      
//       {/* Glassmorphism overlay */}
//       <div className="absolute inset-0 bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl" />
      
//       {children}
//     </div>
//   );

//   const FloatingIcon = ({
//     Icon,
//     delay = 0,
//     size = "w-4 h-4"
//   }: {
//     Icon: React.ComponentType;
//     delay?: number;
//     size?: string;
//   }) => (
//     <div 
//       className={`absolute ${size} text-white/30 animate-bounce`} 
//       style={{ 
//         animationDelay: `${delay}s`,
//         animationDuration: '3s'
//       }}
//     >
//       <Icon />
//     </div>
//   );

//   return (
//     <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//       {/* Animated background elements */}
//       <div className="absolute inset-0">
//         {/* Grid pattern */}
//         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
//         {/* Moving gradient orbs */}
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        
//         {/* Mouse-following spotlight */}
//         <div 
//           className="absolute w-96 h-96 bg-gradient-radial from-white/5 to-transparent rounded-full blur-3xl pointer-events-none transition-all duration-300"
//           style={{
//             left: mousePos.x - 192,
//             top: mousePos.y - 192,
//           }}
//         />
//       </div>

//       <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
//         <div className="max-w-7xl w-full">
//           {/* Header with floating elements */}
//           <div className="text-center mb-16 relative">
//             <FloatingIcon Icon={Sparkles} delay={0} size="w-6 h-6" />
//             <FloatingIcon Icon={TrendingUp} delay={1} size="w-5 h-5" />
//             <FloatingIcon Icon={Users} delay={2} size="w-4 h-4" />
            
//             <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 text-white/80 text-sm">
//               <Zap className="w-4 h-4" />
//               <span>Connect • Trade • Grow</span>
//             </div>
            
//             <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-emerald-100 mb-6 leading-tight">
//               Business
//               <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400">
//                 Connect
//               </span>
//             </h1>
            
//             <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
//               The future of B2B connections is here. Join thousands who&#39;ve transformed their business relationships.
//             </p>
//           </div>

//           {/* Cards Container */}
//           <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            
//             {/* Buyer Card */}
//             <CardHoverEffect 
//               cardType="buyer" 
//               gradient="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700"
//             >
//               <div className="relative z-10 p-8 md:p-12 text-white h-full min-h-[400px] flex flex-col">
//                 {/* Floating icons around the main icon */}
//                 <div className="relative mb-8">
//                   <div className="w-20 h-20 mx-auto relative">
//                     <ShoppingBag className="w-20 h-20 text-white drop-shadow-2xl" />
//                     <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
//                       <Sparkles className="w-3 h-3 text-yellow-900" />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex-grow flex flex-col justify-center">
//                   <h2 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-lg">
//                     I&#39;m a Buyer
//                   </h2>
//                   <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
//                     Discover premium suppliers, negotiate better deals, and streamline your procurement process with AI-powered matching.
//                   </p>
//                 </div>

//                 {/* Action area */}
//                 <div className="flex items-center justify-between">
//                   <div className="space-y-1">
//                     <div className="flex items-center gap-2 text-sm text-white/80">
//                       <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
//                       <span>10,000+ verified suppliers</span>
//                     </div>
//                     <div className="flex items-center gap-2 text-sm text-white/80">
//                       <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-300" />
//                       <span>AI-powered matching</span>
//                     </div>
//                   </div>
//                   <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform duration-300" />
//                 </div>
//               </div>
//             </CardHoverEffect>

//             {/* Seller Card */}
//             <CardHoverEffect 
//               cardType="seller" 
//               gradient="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700"
//             >
//               <div className="relative z-10 p-8 md:p-12 text-white h-full min-h-[400px] flex flex-col">
//                 {/* Floating icons around the main icon */}
//                 <div className="relative mb-8">
//                   <div className="w-20 h-20 mx-auto relative">
//                     <Store className="w-20 h-20 text-white drop-shadow-2xl" />
//                     <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
//                       <TrendingUp className="w-3 h-3 text-green-900" />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex-grow flex flex-col justify-center">
//                   <h2 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-lg">
//                     I&#39;m a Seller
//                   </h2>
//                   <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
//                     Expand your reach, connect with qualified buyers, and grow your revenue with our intelligent marketplace platform.
//                   </p>
//                 </div>

//                 {/* Action area */}
//                 <div className="flex items-center justify-between">
//                   <div className="space-y-1">
//                     <div className="flex items-center gap-2 text-sm text-white/80">
//                       <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
//                       <span>50,000+ active buyers</span>
//                     </div>
//                     <div className="flex items-center gap-2 text-sm text-white/80">
//                       <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-300" />
//                       <span>Smart lead generation</span>
//                     </div>
//                   </div>
//                   <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform duration-300" />
//                 </div>
//               </div>
//             </CardHoverEffect>
//           </div>

//           {/* Bottom CTA */}
//           <div className="text-center mt-16">
//             <p className="text-white/60 text-sm">
//               Join over 100,000+ businesses already using Business Connect
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useRouter } from "next/navigation";
import { useAppContext } from "../context/AppContext";
import Landing from "../components/Landing";

export default function HomePage() {
  const router = useRouter();
  const { setUserType } = useAppContext();

  return (
    <Landing
      onChoose={(type) => {
        setUserType(type);
        router.push("/onboarding");
      }}
    />
  );
}

