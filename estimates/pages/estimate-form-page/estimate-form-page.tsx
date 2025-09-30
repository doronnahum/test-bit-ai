import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { PageLayout } from '@doronnahum/design.layouts.page-layout';
import { Heading } from '@doronnahum/design.typography.heading';
import { TextInput } from '@doronnahum/design.inputs.text-input';
import { SelectList, SelectListOptionType } from '@doronnahum/design.inputs.select-list';
import { Button } from '@doronnahum/design.actions.button';
import { useGetEstimate, useSaveEstimate } from '@doronnahum/estimates.hooks.use-estimates';
import { useListSpecificationItems, SpecificationItem } from '@doronnahum/specifications.hooks.use-specifications';
import { EstimateItem } from '@doronnahum/estimates.entities.estimate';
import type { EstimateItemFormType } from './estimate-item-form-type.js';
import styles from './estimate-form-page.module.scss';

const finishLevelOptions: SelectListOptionType[] = [
  { value: 'economical', label: 'Economical' },
  { value: 'standard', label: 'Standard' },
  { value: 'quality', label: 'Quality' },
  { value: 'premium', label: 'Premium' },
];

/**
 * Defines the properties for the EstimateFormPage component.
 */
export type EstimateFormPageProps = {
  /**
   * An optional CSS class name to apply to the root element of the component.
   */
  className?: string;
};

/**
 * A page component for creating and editing cost estimates. It features a modern,
 * conversational UI that guides the user through the process of building an estimate
 * step-by-step, with real-time cost updates.
 */
export function EstimateFormPage({ className }: EstimateFormPageProps) {
  const { estimateId } = useParams<{ estimateId: string }>();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState<EstimateItemFormType[]>([]);
  const [totalCost, setTotalCost] = useState(0);

  const isEditing = !!estimateId;

  const { estimate, loading: isLoadingEstimate } = useGetEstimate(estimateId);
  const { specificationItems, loading: isLoadingSpecs } = useListSpecificationItems();
  const [saveEstimate, { loading: isSaving }] = useSaveEstimate();

  useEffect(() => {
    if (isEditing && estimate && specificationItems && specificationItems.length > 0) {
      setName(estimate.name);
      setDescription(estimate.description);
      const formItems = estimate.items.map((item) => {
        const specItem = specificationItems.find(s => s.id === item.specificationItemId);
        return {
          id: `${item.specificationItemId}-${Math.random()}`,
          specItem,
          quantity: item.quantity,
          finishLevel: item.finishLevel,
        };
      }).filter(item => !!item.specItem);
      setItems(formItems as EstimateItemFormType[]);
    }
  }, [estimate, isEditing, specificationItems]);

  useEffect(() => {
    const cost = items.reduce((acc, item) => {
      if (!item.specItem || !item.specItem.costRanges) {
        return acc;
      }
      const costRange = item.specItem.costRanges.find(cr => cr.finishLevel === item.finishLevel);
      if (!costRange) {
        return acc;
      }
      const averageCostPerUnit = (costRange.minCost + costRange.maxCost) / 2;
      return acc + (averageCostPerUnit * (Number(item.quantity) || 0));
    }, 0);
    setTotalCost(cost);
  }, [items]);

  const handleAddItem = () => {
    setItems(prev => [
      ...prev,
      {
        id: `new-item-${Date.now()}`,
        quantity: 1,
        finishLevel: 'standard',
      },
    ]);
  };

  const handleRemoveItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleItemChange = (id: string, field: keyof EstimateItemFormType, value: any) => {
    setItems(prev =>
      prev.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };
          if (field === 'specItem') {
            updatedItem.specItem = value as SpecificationItem;
          }
          return updatedItem;
        }
        return item;
      })
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const estimateItemsToSave = items
      .filter(item => item.specItem)
      .map(item => new EstimateItem(
        item.specItem!.id,
        item.finishLevel,
        Number(item.quantity) || 0,
        0
      ).toObject());

    const result = await saveEstimate({
      id: estimateId,
      name,
      description,
      items: estimateItemsToSave,
    });
    
    const savedEstimateId = result.data?.saveEstimate?.id;

    if (savedEstimateId) {
      navigate(`/estimates/${savedEstimateId}`);
    }
  };

  const specOptions = useMemo<SelectListOptionType[]>(() =>
    specificationItems?.map(spec => ({
      value: spec.id,
      label: spec.name,
    })) || [],
    [specificationItems]
  );
  
  if (isLoadingEstimate || isLoadingSpecs) {
    return <PageLayout title="Loading..."><p>Loading estimate details...</p></PageLayout>;
  }

  return (
    <PageLayout
      title={isEditing ? 'Edit Estimate' : 'Create New Estimate'}
      description="Use our conversational form to build your project estimate step-by-step."
    >
      <form onSubmit={handleSubmit} className={classNames(styles.estimateFormPage, className)}>
        <div className={styles.formWrapper}>
          <div className={styles.chatScrollArea}>
            <div className={styles.chatBlock}>
              <div className={styles.botBubble}>First, what should we name this new estimate?</div>
              <div className={styles.userBubble}>
                <TextInput value={name} onChange={e => setName(e.target.value)} placeholder="e.g., 'My Dream Home Renovation'" />
              </div>
            </div>

            <div className={styles.chatBlock}>
              <div className={styles.botBubble}>Great. Now, could you provide a brief description?</div>
              <div className={styles.userBubble}>
                <TextInput value={description} onChange={e => setDescription(e.target.value)} placeholder="e.g., 'Complete overhaul of the kitchen and two bathrooms'" />
              </div>
            </div>
            
            <div className={styles.chatBlock}>
              <div className={styles.botBubble}>Let's add the items for your estimate. You can add as many as you need.</div>
               <div className={styles.userBubble}>
                <div className={styles.itemsContainer}>
                  {items.map((item, index) => (
                    <div key={item.id} className={styles.itemForm}>
                      <button type="button" onClick={() => handleRemoveItem(item.id)} className={styles.removeItemButton} aria-label="Remove item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      <div className={styles.itemFieldGroup}>
                        <label htmlFor={`spec-item-${index}`}>Specification Item</label>
                        <SelectList
                          options={specOptions}
                          value={item.specItem?.id}
                          onChange={specId => {
                            const selectedSpec = specificationItems?.find(s => s.id === specId);
                            handleItemChange(item.id, 'specItem', selectedSpec);
                          }}
                          placeholder="Select an item..."
                        />
                      </div>
                      <div className={styles.itemFieldGroup}>
                        <label htmlFor={`quantity-${index}`}>Quantity</label>
                        <TextInput
                          id={`quantity-${index}`}
                          type="number"
                          value={String(item.quantity)}
                          onChange={e => handleItemChange(item.id, 'quantity', e.target.value)}
                          placeholder="e.g., 100"
                        />
                      </div>
                      <div className={styles.itemFieldGroup}>
                        <label htmlFor={`finish-level-${index}`}>Finish Level</label>
                        <SelectList
                          options={finishLevelOptions}
                          value={item.finishLevel}
                          onChange={value => handleItemChange(item.id, 'finishLevel', value)}
                        />
                      </div>
                    </div>
                  ))}
                  <Button type="button" onClick={handleAddItem} appearance="tertiary">
                    + Add Another Item
                  </Button>
                </div>
              </div>
            </div>
            
            <div className={styles.actions}>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? 'Saving...' : (isEditing ? 'Save Changes' : 'Create Estimate')}
              </Button>
            </div>
          </div>
          
          <div className={styles.summaryPanel}>
            <Heading level={2} visualLevel={4} style={{ color: 'var(--colors-text-inverse)' }}>Live Estimate</Heading>
            <div className={styles.totalCost}>
              <h3>Estimated Total Cost</h3>
              <p>
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                }).format(totalCost)}
              </p>
            </div>
            <p style={{ opacity: 0.8, fontSize: 'var(--typography-sizes-body-small)', color: 'var(--colors-text-inverse)'}}>
              This is a preliminary estimate. Costs will update as you add or modify items.
            </p>
          </div>
        </div>
      </form>
    </PageLayout>
  );
}