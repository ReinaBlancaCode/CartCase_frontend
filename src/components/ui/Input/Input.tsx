import "./Input.scss";

type CustomInputProps = {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type: "text" | "search";
  className?: string;
  //если просто иконка
  icon?: React.ReactNode;

  /** Если это иконка-кнопка (например, проверить промокод) */
  actionIcon?: React.ReactNode;
  onActionClick?: () => void;
};

export const CustomInput = ({
  value,
  onChange,
  placeholder,
  icon,
  type,
  className,
  actionIcon,
  onActionClick,
}: CustomInputProps) => {
  const inputClasses = `custom-input ${className || ""}`.trim();
  return (
    <div className={inputClasses}>
      {/* если есть icon, то добавляем ее */}
      {icon && <span className="custom-input__icon">{icon}</span>}
      <input
        className="custom-input__field"
        type={type}
        // name="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />

      {/* Если промокод (иконка-кнопка) */}
      {actionIcon && onActionClick && (
        <button
          type="button"
          className="custom-input__action"
          onClick={onActionClick}
        >
          {actionIcon}
        </button>
      )}
    </div>
  );
};
