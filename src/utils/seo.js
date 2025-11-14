export const setPageTitle = (path, customTitle = '') => {
  const baseTitle = "ICC Women's World Cup"
  
  const titleMap = {
    '/': `${baseTitle} - Home`,
    '/matches': `Matches - ${baseTitle}`,
    '/teams': `Teams - ${baseTitle}`,
    '/players': `Players - ${baseTitle}`,
    '/media': `Media Gallery - ${baseTitle}`,
    '/about': `About - ${baseTitle}`
  }

  let title = titleMap[path] || baseTitle
  
  if (customTitle) {
    title = `${customTitle} - ${baseTitle}`
  }

  document.title = title
  
  // Update meta description based on page
  const metaDescription = document.querySelector('meta[name="description"]')
  if (metaDescription) {
    const descriptionMap = {
      '/': 'Official ICC Women\'s World Cup website - Follow live scores, match schedules, team standings, player stats, and exclusive media content.',
      '/matches': 'View complete match schedule, results, and live scores from the ICC Women\'s World Cup.',
      '/teams': 'Explore all teams participating in the ICC Women\'s World Cup with detailed profiles and statistics.',
      '/players': 'Get to know the star players of the ICC Women\'s World Cup with detailed profiles and career statistics.',
      '/media': 'Browse exclusive photos and video highlights from the ICC Women\'s World Cup matches.',
      '/about': 'Learn about the ICC Women\'s World Cup history, mission, and tournament information.'
    }
    
    metaDescription.setAttribute('content', descriptionMap[path] || descriptionMap['/'])
  }
}

export const updateMetaTags = (tags) => {
  // Update or create meta tags dynamically
  Object.entries(tags).forEach(([name, content]) => {
    let metaTag = document.querySelector(`meta[name="${name}"]`)
    
    if (!metaTag) {
      metaTag = document.createElement('meta')
      metaTag.name = name
      document.head.appendChild(metaTag)
    }
    
    metaTag.content = content
  })
}