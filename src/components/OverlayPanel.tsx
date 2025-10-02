import { OverlayPanel } from 'primereact/overlaypanel';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { forwardRef, useState } from 'react';
import { type Artwork } from '../types/artwork.types';

interface RowSelectorProps {
    artworks: Artwork[];
    onSelectRows: (selectedRows: Artwork[]) => void;
}

const RowSelector = forwardRef<OverlayPanel, RowSelectorProps>(
    ({ artworks, onSelectRows }, ref) => {
        const [selectCount, setSelectCount] = useState<number | null>(null);

        const handleSelectRows = () => {
            if (selectCount && selectCount > 0) {
                const rowsToSelect = artworks.slice(0, Math.min(selectCount, artworks.length));
                onSelectRows(rowsToSelect);
                
                // Hide overlay panel
                if (ref && 'current' in ref && ref.current) {
                    ref.current.hide();
                }
                
                setSelectCount(null);
            }
        };

        return (
            <OverlayPanel 
                ref={ref} 
                showCloseIcon 
                style={{ width: '300px' }}
                appendTo={document.body}
                dismissable
            >
                <div className="p-3">
                    <div className="field">
                        <InputNumber
                            id="selectCount"
                            value={selectCount}
                            onValueChange={(e) => setSelectCount(e.value !== undefined ? e.value : null)}
                            min={1}
                            max={artworks.length}
                            placeholder="Enter number"
                            className="w-full"
                            showButtons={false}
                        />
                    </div>
                    <div className="flex justify-content-between align-items-center mt-3">
                        <small className="text-600 ml-2">
                            Available: {artworks.length} rows
                        </small>
                        <Button
                            label="Submit"
                            icon="pi pi-check"
                            onClick={handleSelectRows}
                            disabled={!selectCount || selectCount <= 0}
                            size="small"
                        />
                    </div>
                </div>
            </OverlayPanel>
        );
    }
);

RowSelector.displayName = 'RowSelector';

export default RowSelector;