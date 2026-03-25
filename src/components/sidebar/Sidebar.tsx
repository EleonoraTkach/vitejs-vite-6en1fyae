export const Sidebar = () => {
  return (
    <aside className="w-64 border-r flex flex-col">
      <button className="p-3 border-b">+ Новый чат</button>

      <div className="p-2">
        <SearchInput />
      </div>

      <ChatList />
    </aside>
  );
};