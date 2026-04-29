import { User } from '@/types/game';

interface UserSelectorProps {
  users: User[];
  selectedUser: User | null;
  onSelect: (user: User) => void;
}

export const UserSelector: React.FC<UserSelectorProps> = ({
  users,
  selectedUser,
  onSelect,
}) => {
  if (users.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      {users.map((user) => (
        <button
          key={user.id}
          type="button"
          className={`
            flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-all
            hover:scale-105
            ${selectedUser?.id === user.id 
              ? 'border-primary bg-primary/10 shadow-sm' 
              : 'border-border hover:border-muted-foreground'
            }
          `}
          onClick={() => onSelect(user)}
        >
          <span className="text-lg">{user.avatar}</span>
          <span className="text-sm font-medium">{user.name}</span>
        </button>
      ))}
    </div>
  );
};