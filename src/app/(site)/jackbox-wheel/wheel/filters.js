import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faFilter, faSliders, faXmark } from '@fortawesome/free-solid-svg-icons';

import '@/app/(site)/styles/bento.css';

const Filters = (props) => {
  // const [sliderData, setSliderData] = useState(props.numberOfPlayers);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    props.onApply('playerCount', props.sliderData, null, document.querySelector('input[name="player-count"]'));
  }, []);

  function updateSlider(value) {
    props.onApply('playerCount', value, null, document.querySelector('input[name="player-count"]'));
  }

  function toggleCheckbox(e) {
    const checkbox = e.target.closest('.filter-checkbox').querySelector('input');
    checkbox.click();
  }

  function applyFilter(e) {
    const type = e.target.closest('.filter-checkbox').getAttribute('data-type');
    const data = e.target.value;
    const dataValue = e.target.checked;
    console.log('apply filter!', type, data, dataValue);
    props.onApply(type, data, dataValue, e.target);
  }

  function toggleDropdown(e) {
    const filterSet = e.target.closest('.filter-set');
    if (filterSet.classList.contains('open-filter')) {
      filterSet.classList.remove('open-filter');
    }
    else {
      // const prevFilter = document.querySelector('.filter-set.open-filter');
      // if (prevFilter) prevFilter.classList.remove('open-filter');
      filterSet.classList.add('open-filter');
    }
  }

  function toggleFilterTray(e) {
    if (e.target.closest('#open-filters')) {
      if (window.outerWidth <= 500) {
        document.documentElement.dataset.scrollLocked = true;
      }
      setFiltersOpen(true);
    }
    else if (e.target.closest('#close-filters')) {
      document.documentElement.dataset.scrollLocked = false;
      setFiltersOpen(false);
    }
  }

  function resetAllFilters() {
    Array.from(document.querySelectorAll('input')).forEach((input) => {
      if (input.type === 'range') {
        return;
      }
      input.checked = true;

      const type = input.closest('.filter-checkbox').getAttribute('data-type');
      const data = input.value;
    });
    props.resetFilters();
  }

  const confettiToggleHandler = () => {
    if (props.confettiAllowed) {
      props.onToggleConfetti(false);
    }
    else {
      props.onToggleConfetti(true);
    }
  }

    return (
        <>
            <button
                className={props.toggleClassName + " bento-box-compartment"}
                type="button" id="open-filters"
                aria-roledescription="open the filter tray"
                onClick={(e) => toggleFilterTray(e)}
            >
                <FontAwesomeIcon icon={faSliders} />
                Filters
                {/* &amp; Options */}
            </button>
            <div className={props.className} data-open={filtersOpen}>
                <div>
                    <div className="filters-inner bento-box-compartment">
                        <div className="filters-top-bar">
                        <h2>
                            Filters
                            {/* & Options */}
                        </h2>
                        <button
                            type="button" id="close-filters"
                            aria-roledescription="close the filter tray"
                            onClick={(e) => toggleFilterTray(e)}
                        >
                            <FontAwesomeIcon icon={faXmark} />
                        </button>
                        </div>

                        <div id="player-count-set" className="filter-set">
                            <label style={{ fontSize: 20 }}>Number of Players</label>
                            <div style={{ display: 'flex', alignItems: 'center', margin: '16px auto 0 12px' }}>
                                <input type="range" name="player-count" min="1" max="10" onChange={(e) => {updateSlider(e.target.value)}} defaultValue={props.defaultPlayerCount} />
                                <span style={{ marginLeft: 8, fontSize: 18 }}>{props.sliderData}</span>
                            </div>
                        </div>

                        <div id="game-pack-set" className="filter-set open-filter">
                            <label onClick={(e) => toggleDropdown(e)}>Party Packs <FontAwesomeIcon icon={faChevronDown} height={24} width={24} /></label>
                            <div className="filter-dropdown">
                                {props.partyPacks.map(x =>  // change this stuff
                                    <div key={x} className="filter-checkbox" data-type="pack" data-pack-name={typeof(x)}>
                                        <input type="checkbox" defaultChecked="true" value={x} onChange={(e) => applyFilter(e)} />
                                        <label htmlFor={x} onClick={(e) => toggleCheckbox(e)}>{x}</label>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div id="category-set" className="filter-set open-filter">
                            <label onClick={(e) => toggleDropdown(e)}>Categories <FontAwesomeIcon icon={faChevronDown} /></label>
                            <div className="filter-dropdown">
                                {props.categories.map(x => 
                                <div key={x} className="filter-checkbox" data-type="category">
                                    <input type="checkbox" defaultChecked="true" value={x} onChange={(e) => applyFilter(e)} />
                                    <label htmlFor={x} onClick={(e) => toggleCheckbox(e)}>{x}</label>
                                </div>
                                )}
                            </div>
                        </div>

                        <div id="playStyle-set" className="filter-set open-filter">
                            <label onClick={(e) => toggleDropdown(e)}>Play Styles <FontAwesomeIcon icon={faChevronDown} /></label>
                            <div className="filter-dropdown">
                                {props.playStyles.map(x => 
                                    <div key={x} className="filter-checkbox" data-type="playStyle">
                                        <input type="checkbox" defaultChecked="true" value={x} onChange={(e) => applyFilter(e)} />
                                        <label htmlFor={x} onClick={(e) => toggleCheckbox(e)}>{x}</label>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* <div id="chat_friendly-set" className="filter-set open-filter">
                            <label onClick={(e) => toggleDropdown(e)}>Stranger-Friendly <FontAwesomeIcon icon={faChevronDown} /></label>
                            <div className="filter-dropdown">
                                <fieldset> */}
                                    {/* <legend>Chat friendly?</legend> */}
                                    {/* <label className="filter-checkbox filter-radio" data-type="chat_friendly">
                                        <input type="radio" name="chat-friendly" value="friends-only" onChange={(e) => applyFilter(e)} />
                                        Friends Only
                                    </label>
                                    <label className="filter-checkbox filter-radio" data-type="chat_friendly">
                                        <input type="radio" name="chat-friendly" value="no-filter" defaultChecked onChange={(e) => applyFilter(e)} />
                                        Do not filter
                                    </label>
                                    <label className="filter-checkbox filter-radio" data-type="chat_friendly">
                                        <input type="radio" name="chat-friendly" value="stranger-friendly" onChange={(e) => applyFilter(e)} />
                                        Stranger Friendly
                                    </label>
                                </fieldset>
                            </div>
                        </div> */}

                        {/* <div className="filter-set open-filter" data-confetti-allowed={props.confettiAllowed}>
                            <label onClick={(e) => toggleDropdown(e)}>Options <FontAwesomeIcon icon={faChevronDown} /></label>
                            <div className="filter-dropdown">
                                <div id="confetti-toggle-container">
                                <p>Toggle Confetti</p>
                                <button className="confetti-toggle" onClick={confettiToggleHandler}>
                                    <div className="toggle-switch"></div>
                                </button>
                                </div>
                            </div>
                        </div> */}

                        <div id="reset-filters" className="filter-set">
                            <button onClick={resetAllFilters}>
                                Reset Filters
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Filters;