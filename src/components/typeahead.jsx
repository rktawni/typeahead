import './typeahead.css';
import { useState, useRef } from 'react';
import { debounce } from '../utils/util';
import FRUIT_LSIT from '../data/data';

export function TypeAhead() {
    const [suggestionList, setSuggestionList] = useState([]);
    const [searchText, setSearchText] = useState('');
    const debouncedFilterList = useRef(debounce(filterList, 1000)).current;
    const handleInputChange = (evt) => {
        setSearchText(evt.target.value)
        const inputValue = evt.target.value;
        debouncedFilterList(inputValue);

    }
    function filterList(val) {
        if (!val.length) {
            setSuggestionList([])
            return;
        }
        let suggestions = FRUIT_LSIT.filter((item) => {
            return item.startsWith(val);
        })
        setSuggestionList([...suggestions]);
    }

    const selectSuggestion = (val) => {
        setSearchText(val);
        setSuggestionList([]);
    }
    return (
        <div className='typeahead-container'>
            <input className='input-box' onChange={handleInputChange} value={searchText} />
            <div className='fixedPositionContainer'>{
                suggestionList.map((val) =>
                    <div onClick={() => selectSuggestion(val)} key={val} className='suggestionListItem'>{val}</div>
                )}
            </div>
        </div>
    )
}