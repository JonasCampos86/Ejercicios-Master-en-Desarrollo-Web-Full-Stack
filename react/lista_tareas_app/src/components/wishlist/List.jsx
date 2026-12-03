const List = ({ items, error }) => {
    return(
        <>
            <h2 className="text-2xl font-bold text-center mb-4">Lista de deseos de la comunidad de Conquer Blocks</h2>
            <ul>
                {items.map((item) => (
                    <li key={item.id} className="text-lg text-gray-700 text-center mb-2 container mx-auto bg-white rounded-lg shadow-md p-4">
                        {item.text}
                    </li>
                    ))}
                </ul>
            {error &&
            <div className="text-black text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                        <span className="block sm:inline">{error}</span>
            </div>}
        </>
    )
}

export default List;