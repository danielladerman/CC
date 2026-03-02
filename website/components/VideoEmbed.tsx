interface VideoEmbedProps {
  url: string;
}

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function VideoEmbed({ url }: VideoEmbedProps) {
  const ytId = getYouTubeId(url);

  if (ytId) {
    return (
      <div className="relative w-full pb-[56.25%] rounded-[12px] overflow-hidden bg-brand-black mb-10">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${ytId}`}
          title="Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="block bg-brand-gray-50 border border-brand-gray-100 rounded-[12px] p-8 text-center mb-10 no-underline hover:border-accent transition-colors duration-200">
      <p className="text-[0.88rem] font-semibold text-accent">Watch the video &rarr;</p>
    </a>
  );
}
