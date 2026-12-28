import { setContext } from 'svelte';
import {
  DODO_CONTEXT_KEY,
  type DodoContext,
} from '../../../../../utils/dodo-context/get-dodo-context.js';

/** Set Dodo UI context for descendant components. */
export function setDodoContext(context: DodoContext): DodoContext {
  return setContext(DODO_CONTEXT_KEY, context);
}
