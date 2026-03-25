export const ChatWindow = () => {
  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <div className="p-4 border-b flex justify-between">
        <h2>Название чата</h2>
        ⚙️
      </div>

      {/* Messages */}
      <MessageList />

      {/* Input */}
      <InputArea />
    </div>
  );
};