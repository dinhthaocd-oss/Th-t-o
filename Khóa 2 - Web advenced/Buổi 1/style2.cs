.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.item-1 {
    grid-column: span 2;
}

.item-2 {
    grid-column: 3; 
}

.item-3 {
    grid-column: 1 / -1;
    grid-row: 2;
}