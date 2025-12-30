import Image from "next/image";
import { mcFont } from "./layout";

export default function Home() {
  return (
    <div>
      <div className="w-screen flex flex-col items-center justify-center h-screen bg-[url('https://www.minecraft.net/content/dam/minecraftnet/minecraft/backgrounds/MSA_Stage5_Login.png')]">
        <div className="flex-col mt-30 p-5 ">
          <div
            className={`p-2 bg-stone-400 text-center text-[60px] font-bold text-black ${mcFont.className}`}
          >
            SIGN IN OR SIGN UP
          </div>

          <div className="p-5 flex flex-col items-center gap-5 bg-white">
            <button className="text-center px-6 py-2 border-black border-1 bg-green-600 text-white font-bold text-[30px]">
              SIGN IN WITH MICROSOFT
            </button>
            <button className="text-center px-6 py-2 border-black bg-stone-400 border-1 text-white font-bold text-[30px]">
              SIGN UP
            </button>
            <hr></hr>
            <div className="py-6 text-gray-600">
              Trying to sign in with your Mojang account?{" "}
              <span className="underline text-green-400 underline-green">
                Click here{" "}
              </span>{" "}
              for more info
            </div>
          </div>
          <div className="p-2 bg-stone-400 p-5">
            <p className="text-md text-gray-600">
              Sign in or sign up to conveniently manage your games and wallet in
              one place!
            </p>
            <ul className="text-gray-600 ms-5">
              <li>✓ Buy Minecraft games and Java Realms</li>
              <li> ✓ Customize your Java profile name and character</li>
              <li>✓ Manage your Java and Bedrock Realms and invite friends</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="flex flex-col p-5 items-center bg-black text-white">
        <p className="text-2xl">FOLLOW MINECRAFT</p>
      </div>
    </div>
  );
}
