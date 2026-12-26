'use client';
import Image from "next/image";
import BentoBoxCompartment from "@/app/(site)/components/bentoBoxCompartment";

import { useState, useEffect } from 'react';

// import styles from '../styles/projects/Wheel.module.scss';
import Wheel from './wheel/wheel';
import GamesList from './wheel/gamesList';
import WheelTitle from './wheel/wheelTitle';
import GamesListDesc from './wheel/gamesListDesc';

import gamesDataRaw from './wheel/games_data.json';
import Filters from './wheel/filters';
import BackToWheel from './wheel/backToWheel';
import WinnerGame from './wheel/winnerGame';

import "./wheel-styles.css";

const defaultPlayerCount = 4;
const minWheelSlices = 6;

const getPackByGame = (game) => gamesDataRaw.games.find(x => x.title === game)?.pack;

export default function WheelPage() {
  const gamesData = gamesDataRaw.games;

  const [activeGames, setActiveGames] = useState(gamesData);
  const [disallowedGames, setDisallowedGames] = useState([]); // these are the games that are MANUALLY toggled. unaffected by filters.
  const [filteredOutGames, setFilteredOutGames] = useState([]);
  const [numberOfPlayers, setNumberOfPlayers] = useState(defaultPlayerCount);
  const [offAttributes, setOffAttributes] = useState({"pack": [], "category": [], "playStyle": [], "chat_friendly": []});
  const [winningGame, setWinningGame] = useState('');

  const [showWheelButton, setShowWheelButton] = useState(false);
  const [confettiAllowed, setConfettiAllowed] = useState(true);
  const [sliderData, setSliderData] = useState(defaultPlayerCount);

  const finalGameSet = activeGames.filter(x => !filteredOutGames.includes(x)).filter(x => !disallowedGames.includes(x));

  let originalCategories = [... new Set(gamesData.map(x => x.category))];
  let categories = [];
  originalCategories.forEach((category, index) => {
    if (category.includes(' ')) {
      originalCategories.splice(index, 1);
      categories.push(category.split(' ')[0], category.split(' ')[1]);
    }
    else {
      categories.push(category);
    }
  });
  categories = [... new Set(categories)];

  let playStyles = [... new Set(gamesData.map(x => x.playStyle))];
  let partyPacks = [... new Set(gamesData.map(x => x.pack))];

  const applyChange = (type, data, dataToggle, target) => {
    if (type === 'game') { // dataToggle for this is probably reverse of what I would want it. boolean to text is dumb.
      const thisGame = gamesData.filter(x => x.title === data)[0];
      if(dataToggle == 'true' && !disallowedGames.includes(thisGame)) { // user wants this game disallowed
        let newDisallowedGames = [... new Set(disallowedGames), thisGame];
        if (activeGames.filter(x => !filteredOutGames.includes(x)).filter(x => !newDisallowedGames.includes(x)).length <= minWheelSlices) {
          window.alert(`No less than ${minWheelSlices} games please. That\'s my favorite number.`);
        }
        else {
          setDisallowedGames(newDisallowedGames);
        }
      }
      else if (dataToggle == 'false' && (disallowedGames.includes(thisGame) || filteredOutGames.includes(thisGame))) { // user wants to put this game back in the mix
        const indexOfGameToAllow = disallowedGames.indexOf(thisGame);
        let newDisallowedGames = [... new Set(disallowedGames)];
        newDisallowedGames.splice(indexOfGameToAllow, 1);

        const indexOfGameToUnfilter = filteredOutGames.indexOf(thisGame);
        let newFilteredOutGames = [... new Set(filteredOutGames)];
        newFilteredOutGames.splice(indexOfGameToUnfilter, 1);

        if (activeGames.filter(x => !newFilteredOutGames.includes(x)).filter(x => !newDisallowedGames.includes(x)).length <= minWheelSlices) {
          window.alert(`No less than ${minWheelSlices} games please. That\'s my favorite number.`);
        }
        else {
          setDisallowedGames(newDisallowedGames);
          setFilteredOutGames(newFilteredOutGames);
        }
      }
    }
    else if(type === 'playerCount') {
      let validGames = gamesData.filter(x => x['min_players'] <= data && x['max_players'] >= data);
      let newActiveGames = gamesData.filter(x => !disallowedGames.includes(x)).filter(x => validGames.includes(x));
      let shownGames = newActiveGames.filter(x => !filteredOutGames.includes(x)).filter(x => !disallowedGames.includes(x))
      if (shownGames.length <= minWheelSlices && validGames.length > 0) {
        window.alert('Ack!! Wheel cannot go so smol!');
        document.querySelector('input[name="player-count"]').value = numberOfPlayers;
        setSliderData(numberOfPlayers);
      }
      else if(data) {
        setSliderData(data);
        setNumberOfPlayers(data);
        setActiveGames(newActiveGames);
      }
    }
    else {
      // update a reference that we are filtering in or out
      // {"pack": [], "category": [], "playStyle": []}
      let newOffAttributes = offAttributes;

      // if the attribute is currently filtered out
      if (newOffAttributes[type].filter(x => x.includes(data)).length && dataToggle) {
        if (type === 'chat_friendly') {
            const chatFriendlyData = data?.length ? data : 'no-filter'; // this doesnt work well with null or no-filter. it might now
            newOffAttributes[type] = newOffAttributes[type].filter(x => !x.includes(chatFriendlyData));
        }
        else {
            newOffAttributes[type] = newOffAttributes[type].filter(x => !x.includes(data));
        }
        console.log(newOffAttributes)
        setOffAttributes(newOffAttributes);
      }
      else if (!newOffAttributes[type].filter(x => x.includes(data)).length && !dataToggle) {
        if (type === 'chat_friendly') {
            const chatFriendlyData = data?.length ? data : 'no-filter'; // this doesnt work well with null or no-filter. it might now
            newOffAttributes[type].push(chatFriendlyData);
        }
        else {
            newOffAttributes[type].push(data);
        }
        console.log(newOffAttributes)
        setOffAttributes(newOffAttributes);
      }

      // this section works with chat friendly
      let relevantFilteredGames;
      if (type === 'pack') {
        relevantFilteredGames = gamesData.filter(x => x[type] == data);
      }
      else if (type === 'chat_friendly') {
        const chatFriendlyData = data?.length ? data : 'no-filter'; // this doesnt work well with null or no-filter. it might now
        relevantFilteredGames = gamesData.filter(x => x[type] == chatFriendlyData);
      }
      else {
        relevantFilteredGames = gamesData.filter(x => x[type].includes(data));
      }
      console.log(relevantFilteredGames);

      // radio buttons will never go through !dataToggle
      if (!dataToggle) { // I thinkkkk this means "if data value (checked) is false"... not if data "toggle" really exists or not.
        // filter out relevant games (add to from filteredOutGames)
        let newFilteredOutGames = [... new Set(filteredOutGames), ...relevantFilteredGames];
        let shownGames = finalGameSet.filter(x => !newFilteredOutGames.includes(x));
        if (shownGames.length <= minWheelSlices) {
          window.alert('You\'re gonna make the wheel too small. It can\'t spin like that.');
          target.checked = true;
        }
        else {
          setFilteredOutGames(newFilteredOutGames);
        }
      }
      else { // all radio buttons will route through here
        // add relevant games back into the mix (remove from filteredOutGames)
        // first we need to find out whatever is filtered OFF
        const filterOptions = Object.keys(offAttributes);

        relevantFilteredGames.forEach((game) => {
          filterOptions.forEach((option) => {
            // for categories only
            if (option === 'category') {
              game['category'].split(' ')?.forEach((category) => {
                if (offAttributes['category'].includes(category)) {
                  relevantFilteredGames.splice(relevantFilteredGames.indexOf(game), 1);
                }
              });
            }
            else if (offAttributes[option].length) {
              if (offAttributes[option].includes(game[option])) {
                relevantFilteredGames.splice(relevantFilteredGames.indexOf(game), 1);
              }
            }
          });
        });

        setFilteredOutGames(filteredOutGames.filter(x => !relevantFilteredGames.includes(x)));
      }
    }
  }

  const resetFilters = () => {
    setFilteredOutGames([]);
    setDisallowedGames([]);
    setOffAttributes({"pack": [], "category": [], "playStyle": [], "chat_friendly": 'no-filter'});
    setActiveGames(gamesData);
    document.querySelector('input[name="player-count"]').value = defaultPlayerCount;
    setNumberOfPlayers(defaultPlayerCount);
    setSliderData(defaultPlayerCount);
  }

  const toggleWheelButton = () => {
    const firstPack = document.querySelector('[data-description-shown]');
    if (!firstPack) return;
    if (!showWheelButton && window.scrollY + window.innerHeight >= firstPack.offsetTop) {
      setShowWheelButton(true);
    }
    else if (showWheelButton && window.scrollY + window.innerHeight < firstPack.offsetTop) {
      setShowWheelButton(false);
    }
  }

  function updateConfettiAllowed(value) {
    window.sessionStorage.setItem('confetti-allowed', value);
    setConfettiAllowed(value);
  }

  useEffect(() => {
    if (window.sessionStorage.getItem('confetti-allowed') === null) {
      window.sessionStorage.setItem('confetti-allowed', 'true');
    }
    else if(window.sessionStorage.getItem('confetti-allowed') == 'false') {
      setConfettiAllowed(false);
    }

    window.addEventListener('scroll', toggleWheelButton);
  }, [showWheelButton]);

  return (
    <main data-page="index" className="grid w-[95%] max-w-[var(--max-page-width)] mx-auto pb-32 gap-4"> {/* grid-cols-[repeat(4,minmax(0,1fr))] auto-rows-[minmax(200px,auto)] */}
        {/* <BentoBoxCompartment startCol={2} endCol={4} startRow={1} endRow={1}>
            <h1 className="bento-eyebrow">Garden</h1>
            <div id="twitch-offline">
                <h2 className="text-[color:var(--faded-white)] mt-4 mb-8">Coming soon</h2>
                <Image src="/coming-soon/garden-cover.jpg" alt="a garden bed with a variety of plants, in the sunlight" width={800} height={600} />
            </div>
        </BentoBoxCompartment> */}

      <Filters className={'filters'}
        toggleClassName={'filter-toggle'}
        partyPacks={partyPacks}
        categories={categories}
        playStyles={playStyles}
        onApply={(type, data, dataToggle, target) => applyChange(type, data, dataToggle, target)}
        defaultPlayerCount={defaultPlayerCount}
        confettiAllowed={confettiAllowed}
        onToggleConfetti={(value) => updateConfettiAllowed(value)}
        sliderData={sliderData}
        setSliderData={setSliderData}
        resetFilters={resetFilters}
      />

      <WheelTitle className={'wheel-title'} />
      <WinnerGame className={'winner-title'} winningGame={winningGame} pack={getPackByGame(winningGame)} confettiAllowed={confettiAllowed} />
      <Wheel activeGames={finalGameSet} setWinningGame={(e) => setWinningGame(e)} /> {/* make sure active games excludes disallowed games */}

      <GamesListDesc className={'games-list-desc'} />
      <GamesList className={'games-list'}
        packClassName={'pack-group'}
        gamesData={gamesData}
        disallowedGames={disallowedGames}
        numberOfPlayers={numberOfPlayers}
        filteredOutGames={filteredOutGames}
        gamesRemovable={finalGameSet.length > minWheelSlices}
        onApply={(type, data, dataToggle) => applyChange(type, data, dataToggle)}
      />

      {showWheelButton ?
        <BackToWheel className={'back-to-wheel'} />
        : ''
      }

    </main>
  );
}
