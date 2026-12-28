const targets = new Map([['#cefet','about.html#cefet'],['#univ','about.html#univ'],['#courses','archive.html#courses'],['#orion','archive.html#orion'],['#mais1code','archive.html#mais1code']])
location.replace(targets.get(location.hash) || 'about.html#education')
