interface FilterAccordionItem {
  queryParam: string;
  component: React.ReactNode;
  subcomponent?: React.ReactNode[];
  isSubOpen?: boolean;
}

export interface FilterAccordionProps {
  title: string;
  items: FilterAccordionItem[];
}
