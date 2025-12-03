import './Avatar.css';

type AvatarProps = {
  name: string;
  size?: number;
};

export default function Avatar({ name, size }: AvatarProps) {
  const getInitials = (fullName: string) => {
    const names = fullName.trim().split(' ');
    if (names.length === 1) {
      return names[0].charAt(0).toUpperCase();
    }
    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
  };

  const style = size ? { width: size, height: size, fontSize: size * 0.4375 } : {};

  return (
    <div className="avatar" style={style}>
      <span className="avatar__initials">{getInitials(name)}</span>
    </div>
  );
}
