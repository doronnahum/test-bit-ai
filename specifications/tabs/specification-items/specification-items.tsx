import React, { useState, useEffect } from 'react';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import { Flex } from '@doronnahum/design.layouts.flex';
import { Heading } from '@doronnahum/design.typography.heading';
import { TextInput } from '@doronnahum/design.inputs.text-input';
import {
  useListSpecificationItems,
  useCreateSpecificationItem,
  useUpdateSpecificationItem,
  useDeleteSpecificationItem,
  SpecificationItem,
  CreateSpecificationItemInput,
  UpdateSpecificationItemInput,
} from '@doronnahum/specifications.hooks.use-specifications';
import styles from './specification-items.module.scss';

type FormState = Omit<CreateSpecificationItemInput, 'costRanges'>;

const DeleteIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
      fill="currentColor"
    />
  </svg>
);

const SpecificationForm = ({
  initialData,
  onSave,
  onCancel,
  isLoading,
}: {
  initialData?: Partial<SpecificationItem>;
  onSave: (data: FormState) => void;
  onCancel: () => void;
  isLoading: boolean;
}) => {
  const [formState, setFormState] = useState<FormState>({
    name: initialData?.name || '',
    description: initialData?.description || '',
    quantity: initialData?.quantity || 1,
  });

  useEffect(() => {
    setFormState({
      name: initialData?.name || '',
      description: initialData?.description || '',
      quantity: initialData?.quantity || 1,
    });
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formState);
  };

  return (
    <form onSubmit={handleSave} className={styles.form}>
      <Flex flexDirection="column" gap="var(--spacing-large)">
        <Heading level={4}>
          {initialData?.id ? 'Edit Item' : 'Add New Item'}
        </Heading>
        <TextInput
          name="name"
          value={formState.name}
          onChange={handleChange}
          placeholder="Item Name (e.g., 'Concrete Foundation')"
        />
        <TextInput
          name="description"
          value={formState.description}
          onChange={handleChange}
          placeholder="Item Description"
        />
        <TextInput
          name="quantity"
          type="number"
          value={String(formState.quantity)}
          onChange={handleChange}
          placeholder="Quantity"
        />
      </Flex>
      <Flex className={styles.formActions} gap="var(--spacing-default)">
        <Button type="button" appearance="tertiary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" appearance="primary" disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Save'}
        </Button>
      </Flex>
    </form>
  );
};

export type SpecificationItemsProps = {
  /**
   * Optional class name for custom styling.
   */
  className?: string;
  /**
   * Optional inline styles.
   */
  style?: React.CSSProperties;
};

/**
 * A component to display and manage specification items in a tab-like interface,
 * allowing for adding, editing, and deleting items.
 */
export function SpecificationItems({
  className,
  style,
}: SpecificationItemsProps) {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const {
    specificationItems,
    loading: listLoading,
    error: listError,
    refetch,
  } = useListSpecificationItems();
  const [createItem, { loading: createLoading }] = useCreateSpecificationItem();
  const [updateItem, { loading: updateLoading }] = useUpdateSpecificationItem();
  const [deleteItem, { loading: deleteLoading }] = useDeleteSpecificationItem();

  useEffect(() => {
    if (
      !activeItemId &&
      !isAdding &&
      specificationItems &&
      specificationItems.length > 0
    ) {
      setActiveItemId(specificationItems[0].id);
    }
  }, [specificationItems, activeItemId, isAdding]);

  const handleSelectItem = (id: string) => {
    setIsAdding(false);
    setActiveItemId(id);
  };

  const handleAddNew = () => {
    setActiveItemId(null);
    setIsAdding(true);
  };

  const handleCancel = () => {
    setIsAdding(false);
    if (specificationItems && specificationItems.length > 0) {
      setActiveItemId(activeItemId || specificationItems[0].id);
    } else {
      setActiveItemId(null);
    }
  };

  const handleSave = async (data: FormState) => {
    if (isAdding) {
      const input: CreateSpecificationItemInput = data;
      await createItem(input);
    } else if (activeItemId) {
      const input: UpdateSpecificationItemInput = { id: activeItemId, ...data };
      await updateItem(input);
    }
    await refetch();
    setIsAdding(false);
    if (isAdding) {
      setActiveItemId(null);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    await deleteItem(id);
    if (activeItemId === id) {
      setActiveItemId(null);
    }
    await refetch();
  };

  const activeItem = specificationItems?.find((item) => item.id === activeItemId);
  const showForm = isAdding || !!activeItem;

  return (
    <div
      className={classNames(styles.specificationItems, className)}
      style={style}
    >
      <Flex
        className={styles.header}
        justifyContent="space-between"
        alignItems="center"
      >
        <Heading level={3}>Specification Items</Heading>
        <Button onClick={handleAddNew} disabled={isAdding}>
          Add Item
        </Button>
      </Flex>
      {listLoading ? (
        <p>Loading items...</p>
      ) : listError ? (
        <p>Error loading items.</p>
      ) : (
        <Flex className={styles.contentWrapper} gap="var(--spacing-xl)">
          <ul className={styles.sidebar}>
            {specificationItems?.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelectItem(item.id)}
                  className={classNames(styles.itemButton, {
                    [styles.itemButtonActive]: item.id === activeItemId,
                  })}
                >
                  <span className={styles.itemName}>{item.name}</span>
                  <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={(e) => handleDelete(e, item.id)}
                    disabled={deleteLoading}
                  >
                    <DeleteIcon />
                  </button>
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.mainContent}>
            {showForm ? (
              <SpecificationForm
                key={activeItem?.id || 'new'}
                initialData={isAdding ? {} : activeItem}
                onSave={handleSave}
                onCancel={handleCancel}
                isLoading={createLoading || updateLoading}
              />
            ) : (
              <Flex
                className={styles.placeholder}
                alignItems="center"
                justifyContent="center"
              >
                <p>Select an item to edit or add a new one.</p>
              </Flex>
            )}
          </div>
        </Flex>
      )}
    </div>
  );
}