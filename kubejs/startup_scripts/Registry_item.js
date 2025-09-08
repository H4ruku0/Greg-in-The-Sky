StartupEvents.registry('item', gregitsky => {

    /// Circuitos Universales Glicheados [beta] ///
    gregitsky.create('universal_circuit_lv')
    .displayName('Universal Circuit LV')
    .maxStackSize('64')
    gregitsky.create('universal_circuit_mv')
    .displayName('Universal Circuit MV')
    .maxStackSize('64')
    gregitsky.create('universal_circuit_hv')
    .displayName('Universal Circuit HV')
    .maxStackSize('64')
    gregitsky.create('universal_circuit_ev')
    .displayName('Universal Circuit EV')
    .maxStackSize('64')
    gregitsky.create('universal_circuit_iv')
    .displayName('Universal Circuit IV')
    .maxStackSize('64')
    gregitsky.create('universal_circuit_luv')
    .displayName('Universal Circuit LuV')
    .maxStackSize('64')

})