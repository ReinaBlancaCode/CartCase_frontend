interface FilterAccordionItem {
  queryParam: string;
  component: React.ReactNode;
}

export interface FilterAccordionProps {
  title: string;
  items: FilterAccordionItem[];
}
