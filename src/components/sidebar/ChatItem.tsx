export const ChatItem = ({ chat, isActive }: Props) => {
  return (
    <div
      className={`
        p-3 cursor-pointer group flex justify-between
        ${isActive ? "bg-gray-200" : ""}
      `}
    >
      <div className="overflow-hidden">
        <div className="truncate font-medium">{chat.title}</div>
        <div className="text-xs text-gray-500">{chat.date}</div>
      </div>

      <div className="hidden group-hover:flex gap-2">
        ✏️ 🗑️
      </div>
    </div>
  );
};