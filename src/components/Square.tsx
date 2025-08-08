interface SquareProps {
    value: string | null;
    onClick: () => void;
    isWinner?: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinner }) => {
    return (
        <button 
            className={`square ${isWinner ? 'winner' : ''} ${value === 'X' ? 'x' : 'o'}`} 
            onClick={onClick}
        >
            {value}
        </button>
    );
};

export default Square;
