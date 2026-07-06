export interface FilterCheckboxProps {
  label: string;
  queryParam: { name: string; value: string };
  hasChevron?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}
