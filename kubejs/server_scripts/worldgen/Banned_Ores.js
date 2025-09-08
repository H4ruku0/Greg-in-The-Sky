
const BANNED_BLOCKS = [
  'thermal:oil_sand',
  'thermal:oil_red_sand'
]

ServerEvents.tags('block', gregitsky => {
  //banned ores [Specific]
  BANNED_BLOCKS.forEach(block => {
    gregitsky.add('srg:banned_blocks', block)
  })
})

    //removed all gt ore generation
GTCEuServerEvents.oreVeins(gregitsky => {
    gregitsky.removeAll()
})

  //banner ores, again with tags
ServerEvents.tags('block', event => {
    //Thermal Ores
  event.remove('srg:conversion_ores', /^thermal:.*_ore$/)
  event.add('srg:banned_blocks', /^thermal:.*_ore$/)
    //Nuclearcraft
  event.remove('srg:conversion_ores', /^nuclearcraft:.*_ore$/)
  event.add('srg:banned_blocks', /^nuclearcraft:.*_ore$/)
    //Ad Astra
  event.remove('srg:conversion_ores', /^ad_astra:.*_ore$/)
  event.add('srg:banned_blocks', /^ad_astra:.*_ore$/)
    //Draconic Evolution
  event.remove('srg:conversion_ores', /^draconicevolution:.*_ore$/)
  event.add('srg:banned_blocks', /^draconicevolution:.*_ore$/)
    //Embers
  event.remove('srg:conversion_ores', /^embers:.*_ore$/)
  event.add('srg:banned_blocks', /^embers:.*_ore$/)
})

ServerEvents.tags('item', event => {
    //Thermal Ores
  event.remove('srg:conversion_ores', /^thermal:.*_ore$/)
  event.add('srg:banned_blocks', /^thermal:.*_ore$/)
    //Nuclearcraft
  event.remove('srg:conversion_ores', /^nuclearcraft:.*_ore$/)
  event.add('srg:banned_blocks', /^nuclearcraft:.*_ore$/)
    //Ad Astra
  event.remove('srg:conversion_ores', /^ad_astra:.*_ore$/)
  event.add('srg:banned_blocks', /^ad_astra:.*_ore$/)
    //Draconic Evolution
  event.remove('srg:conversion_ores', /^draconicevolution:.*_ore$/)
  event.add('srg:banned_blocks', /^draconicevolution:.*_ore$/)
    //Embers
  event.remove('srg:conversion_ores', /^embers:.*_ore$/)
  event.add('srg:banned_blocks', /^embers:.*_ore$/)
})