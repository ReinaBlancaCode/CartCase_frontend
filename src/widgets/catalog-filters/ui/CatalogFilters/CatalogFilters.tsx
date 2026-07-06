import { useState } from 'react';
import clsx from 'clsx';

import {
  FilterAccordion,
  FilterCheckbox,
  FilterRangePrice,
  FilterToggle,
  useFiltersData,
} from '@/features/catalog-filters';

import { FiltersIcon } from '@/shared/assets/icons';

import { FILTER_TOGGLES } from '../../model/constants';
import styles from './CatalogFilters.module.scss';
import { type CatalogFiltersProps } from './CatalogFilters.props';

export const CatalogFilters = ({ isOpen, setIsOpen }: CatalogFiltersProps) => {
  const { filtersData } = useFiltersData(isOpen);
  const [openCategories, setOpenCategories] = useState<Record<number, boolean>>({});

  const handleCategoryCheckedChange = (categoryId: number, checked: boolean) => {
    setOpenCategories((prev) => ({ ...prev, [categoryId]: checked }));
  };

  return (
    <aside className={clsx(styles.catalogFilters, { [styles.open]: isOpen })}>
      <button className={styles.toggle} onClick={() => setIsOpen(!isOpen)}>
        <FiltersIcon width={32} height={32} />
        <span>Фильтры</span>
      </button>
      {filtersData && (
        <div className={styles.content}>
          <FilterRangePrice />

          {FILTER_TOGGLES.map(({ id, label, queryParam }) => (
            <FilterToggle label={label} key={id} queryParam={queryParam} />
          ))}

          <FilterAccordion
            title='Тип продукта'
            items={filtersData?.categories?.map(({ id, name }) => ({
              component: (
                <FilterCheckbox
                  label={name}
                  key={id}
                  queryParam={{ name: 'category_id', value: id.toString() }}
                  hasChevron
                  onCheckedChange={(checked) => handleCategoryCheckedChange(id, checked)}
                />
              ),
              subcomponent: filtersData.subcategories
                ?.filter((subcategory) => subcategory.parent_id === id)
                .map((subcategory) => (
                  <FilterCheckbox
                    label={subcategory.name}
                    key={subcategory.id}
                    queryParam={{ name: 'subcategory_id', value: subcategory.id.toString() }}
                  />
                )),
              queryParam: 'category_id',
              isSubOpen: !!openCategories[id],
            }))}
          />

          <FilterAccordion
            title='Страна'
            items={filtersData?.countries?.map((value) => ({
              component: (
                <FilterCheckbox
                  label={value}
                  key={value}
                  queryParam={{ name: 'manufacturer_country', value }}
                />
              ),
              queryParam: 'manufacturer_country',
            }))}
          />

          <FilterAccordion
            title='Сортировать'
            items={filtersData?.sort_options?.map(({ label, key, query_param, value }) => ({
              component: (
                <FilterCheckbox
                  label={label}
                  key={key}
                  queryParam={{ name: query_param, value: value.toString() }}
                />
              ),
              queryParam: query_param,
            }))}
          />
        </div>
      )}
    </aside>
  );
};
