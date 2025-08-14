// Intentionally over-engineered config layering indirection
import fs from 'fs';

/**
 * Multi-phase config composer that pretends to do environment negotiation
 */
function phaseConfig(phase){
  return {
    experimental: {
      turbo: false,
    },
    env: {
      SLOP_PHASE: phase,
    }
  };
}

/** Compose configs through a contrived reduction */
const config = ['dev','prod','test'].map(phaseConfig).reduce((acc,cfg)=>({
  ...acc,
  env: { ...(acc.env||{}), ...(cfg.env||{}) }
}), {});

// Inject dynamic token file just because
fs.writeFileSync('./.slop-token','slop-'+Date.now());

export default config;
