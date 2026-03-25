import ReactMarkdown from "react-markdown";

export const Message = ({ variant, text }: Props) => {
  const isUser = variant === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} group`}>
      <div
        className={`
          max-w-[60%] p-3 rounded-lg
          ${isUser ? "bg-blue-500 text-white" : "bg-gray-100"}
        `}
      >
        <ReactMarkdown>{text}</ReactMarkdown>

        <button className="hidden group-hover:block text-xs mt-2">
          Копировать
        </button>
      </div>
    </div>
  );
};