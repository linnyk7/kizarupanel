import Image from 'next/image';

export function KizaruLogo() {
  return (
    <div className="flex items-center justify-center">
      <Image
        src="https://i.ibb.co/4ZSSs6jZ/Chat-GPT-Image-11-de-jan-de-2026-23-56-29.png"
        alt="Kizaru Logo"
        width={128}
        height={128}
        className="h-32 w-32 rounded-full object-cover"
      />
    </div>
  );
}
