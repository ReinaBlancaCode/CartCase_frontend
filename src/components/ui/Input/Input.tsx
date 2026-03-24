import styles from "./Input.module.scss";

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
  
  const inputClasses = `${styles.customInput} ${className || ""}`.trim();
  return (
    <div className={inputClasses}>
      {/* если есть icon, то добавляем ее */}
      {icon && <span className={styles.customInput__icon}>{icon}</span>}
      <input
        className={styles.customInput__field}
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
          className={styles.customInput__action}
          onClick={onActionClick}
        >
          {actionIcon}
        </button>
      )}
    </div>
  );
};
