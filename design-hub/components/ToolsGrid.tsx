const DESIGN_TOOLS = [
  {
    name: "Figma",
    icon: "🎨",
    url: "https://figma.com",
    color: "bg-purple-50 border-purple-200",
  },
  {
    name: "Storybook",
    icon: "📚",
    url: "#",
    color: "bg-pink-50 border-pink-200",
    comingSoon: true,
  },
  {
    name: "Adobe XD",
    icon: "✏️",
    url: "https://adobexd.com",
    color: "bg-red-50 border-red-200",
  },
  {
    name: "Sketch",
    icon: "🎯",
    url: "https://sketch.com",
    color: "bg-yellow-50 border-yellow-200",
  },
  {
    name: "Framer",
    icon: "⚡",
    url: "https://framer.com",
    color: "bg-blue-50 border-blue-200",
  },
  {
    name: "Component Hub",
    icon: "🧩",
    url: "#",
    color: "bg-green-50 border-green-200",
    comingSoon: true,
  },
];

export function ToolsGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {DESIGN_TOOLS.map((tool) => (
        <a
          key={tool.name}
          href={tool.url}
          target={tool.comingSoon ? undefined : "_blank"}
          rel={tool.comingSoon ? undefined : "noopener noreferrer"}
          onClick={(e) => tool.comingSoon && e.preventDefault()}
          className={`flex flex-col items-center justify-center p-4 rounded-lg border ${tool.color} transition-all ${
            !tool.comingSoon ? "hover:shadow-md cursor-pointer" : "opacity-60"
          }`}
        >
          <div className="text-3xl mb-2">{tool.icon}</div>
          <p className="text-sm font-medium text-gray-900 text-center">
            {tool.name}
          </p>
          {tool.comingSoon && (
            <p className="text-xs text-gray-500 mt-1">Coming soon</p>
          )}
        </a>
      ))}
    </div>
  );
}
