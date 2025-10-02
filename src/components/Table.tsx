import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { useEffect, useState, useRef } from 'react';
import { FetchDataFromApi } from '../service/apiServices';
import { InputSwitch } from 'primereact/inputswitch';
import { ProgressSpinner } from 'primereact/progressspinner';
import { type Artwork } from '../types/artwork.types';
import RowSelector from './OverlayPanel';

import { OverlayPanel } from 'primereact/overlaypanel';
import { Button } from 'primereact/button';

const Table = () => {
    const [artworks, setArtworks] = useState<Artwork[]>([]);
    const [selectedArtworks, setSelectedArtworks] = useState<Artwork[]>([]);
    const [rowClick, setRowClick] = useState(true);
    const [loading, setLoading] = useState(false);
  

    // Pagination state
    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(12);
    const [totalRecords, setTotalRecords] = useState(0);

    // Ref for overlay panel
    const op = useRef<OverlayPanel>(null);


    // Function to load data for specific page
    const loadArtworks = async (page: number, pageSize: number) => {
        setLoading(true);
        try {
            console.log(`Loading page ${page} with ${pageSize} items`);
            const response = await FetchDataFromApi(page, pageSize);
            setArtworks(response.data);
            setTotalRecords(response.pagination.total);
        } catch (error) {
            console.error('Error fetching artworks:', error);
        } finally {
            setLoading(false);
        }
    };

    // Load initial data
    useEffect(() => {
        loadArtworks(1, rows);
    }, []);

    // Handle page change
    const onPageChange = (event: any) => {
        const newFirst = event.first;
        const newRows = event.rows;
        const newPage = Math.floor(newFirst / newRows) + 1;

        setFirst(newFirst);
        setRows(newRows);

        // Only call API when page actually changes
        loadArtworks(newPage, newRows);
    };
      // Handle row selection from RowSelector component
    const handleRowSelection = (selectedRows: Artwork[]) => {
        setSelectedArtworks(selectedRows);
    };

   const showOverlayPanel = (event: any) => {
    op.current?.toggle(event);
}
    

    if (loading) {
        return <div className="flex justify-content-center align-items-center loading-container" style={{ height: '50vh' }}><ProgressSpinner /></div>;
    }
    return (
        <div className="card">
            <div className="flex justify-content-center align-items-center mb-4 gap-2 ">
                <InputSwitch inputId="input-rowclick" checked={rowClick} onChange={(e: any) => setRowClick(e.value)} />
                <label htmlFor="input-rowclick">Row Click</label>

                {/* row selector */}
                 <Button
                label="Select Rows"
                icon="pi pi-check-square"
                onClick={showOverlayPanel}
                className="ml-3"
                size="small"
            />
            
               <RowSelector
                    ref={op}
                    artworks={artworks}
                    onSelectRows={handleRowSelection}
                />
            </div>
   

   {/* data table */}
            <DataTable
                value={artworks}
                selectionMode={rowClick ? null : 'checkbox'}
                selection={selectedArtworks}
                onSelectionChange={(e: any) => setSelectedArtworks(e.value)}
                dataKey="id"

                // Server-side pagination props
                lazy={true}
                paginator={true}
                first={first}
                rows={rows}
                totalRecords={totalRecords}
                onPage={onPageChange}
                rowsPerPageOptions={[5, 12, 24, 36, 50]}

                tableStyle={{ minWidth: '50rem' }}
                loading={loading}
            >

{/* columns */}
                <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
                <Column field="title" header="Title" style={{ width: '25%' }}></Column>
                <Column field="place_of_origin" header="Place of Origin" style={{ width: '20%' }}></Column>
                <Column field="artist_display" header="Artist" style={{ width: '25%' }}></Column>
                <Column field="date_start" header="Start Date" style={{ width: '10%' }}></Column>
                <Column field="date_end" header="End Date" style={{ width: '10%' }}></Column>
            </DataTable>
        </div>
    );
}

export default Table;