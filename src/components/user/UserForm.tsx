import { useState } from 'react';
import type { User, AvatarType } from '@/types/game';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AvatarSelector } from './AvatarSelector';

interface UserFormProps {
  onSubmit: (data: Omit<User, 'id' | 'createdAt'>) => void;
  onClose: () => void;
}

export const UserForm: React.FC<UserFormProps> = ({ onSubmit, onClose }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [avatar, setAvatar] = useState<AvatarType>('default-1');
  const [errors, setErrors] = useState<{ name?: string; age?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { name?: string; age?: string } = {};
    
    if (!name.trim()) {
      newErrors.name = '请输入用户名';
    }
    
    const ageNum = parseInt(age);
    if (!age || isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      newErrors.age = '请输入有效年龄 (1-120)';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    onSubmit({
      name: name.trim(),
      age: ageNum,
      avatar,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 用户名 */}
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">
          用户名
        </label>
        <Input
          id="name"
          type="text"
          placeholder="请输入用户名"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErrors(prev => ({ ...prev, name: undefined }));
          }}
          className={errors.name ? 'border-destructive' : ''}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name}</p>
        )}
      </div>

      {/* 年龄 */}
      <div className="space-y-2">
        <label htmlFor="age" className="text-sm font-medium">
          年龄
        </label>
        <Input
          id="age"
          type="number"
          placeholder="请输入年龄"
          value={age}
          onChange={(e) => {
            setAge(e.target.value);
            setErrors(prev => ({ ...prev, age: undefined }));
          }}
          min="1"
          max="120"
          className={errors.age ? 'border-destructive' : ''}
        />
        {errors.age && (
          <p className="text-sm text-destructive">{errors.age}</p>
        )}
      </div>

      {/* 头像选择 */}
      <div className="space-y-2">
        <label className="text-sm font-medium">选择头像</label>
        <AvatarSelector selected={avatar} onSelect={setAvatar} />
      </div>

      {/* 按钮 */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>
          取消
        </Button>
        <Button type="submit">确认</Button>
      </div>
    </form>
  );
};