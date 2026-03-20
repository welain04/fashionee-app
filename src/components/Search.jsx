import search from '../assets/icon/search.svg'

function Search() {
    return (
        <div className="search">
            <label htmlFor="">
                <input type="text" placeholder="Search" className="input search-row" />
                <img src={search} alt="Search Icon" className="search-icon" />
            </label>
        </div>
    );
}

export default Search