/**
 * Suggestions component - Displays a list of US address autocomplete suggestions.
 *
 * This component renders a collection of address suggestions returned from the Smarty
 * US Autocomplete API. Each suggestion is displayed using the Suggestion component,
 * and when clicked, triggers the selectSuggestion callback to handle the user's selection.
 */
import React from "react";
import Suggestion from "./Suggestion";
import {UsAutocompleteSuggestion} from "../interfaces/usAutocomplete";

interface SuggestionsProps {
	suggestions: UsAutocompleteSuggestion[];
	selectSuggestion: (suggestion: UsAutocompleteSuggestion)=> void;
}


const Suggestions: React.FC<SuggestionsProps> = ({ suggestions, selectSuggestion }) => {

	return (
		<div className="autocomplete--suggestions">
			{suggestions.map((suggestion, index) => (
				<Suggestion
					key={index}
					suggestion={suggestion}
					selectSuggestion={selectSuggestion}
				/>
			))}
		</div>
	);
};

export default Suggestions;