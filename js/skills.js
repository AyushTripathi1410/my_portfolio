// Skills: shows where each skill was used
{
  const K = [
    [
      'React',
      [
        'Eightfold AI: features that go to production, in TypeScript',
        'Eightfold AI: accessible panels, filters and date pickers',
      ],
    ],
    ['TypeScript', ['Eightfold AI: most of my frontend work']],
    ['JavaScript', ['Eightfold AI: older parts of the frontend', 'The interfaces of my own projects']],
    [
      'Python',
      [
        'Eightfold AI: Flask endpoints and backend services',
        'Candidate Data Transformer: the whole pipeline',
        'VulnScanner AI: the backend and the model',
      ],
    ],
    ['C and C++', ['My main language for algorithms, with 1000+ LeetCode problems solved in C++']],
    [
      'Flask',
      [
        'Eightfold AI: app endpoints',
        'Candidate Data Transformer: upload API',
        'VulnScanner AI: scan API with live streaming',
      ],
    ],
    [
      'REST APIs',
      [
        'Eightfold AI: public endpoints and their documentation',
        'Car Rental Platform: bookings, payments and admin actions',
      ],
    ],
    ['Solr', ['Eightfold AI: schema fields, indexing and filter queries']],
    [
      'LLMs and agents',
      [
        'Eightfold AI: agent tools with MCP, prompts and structured answers',
        'VulnScanner AI: Llama 3.1 explains each problem and suggests a fix',
      ],
    ],
    ['Accessibility', ['Eightfold AI: screen readers, keyboard focus, 400% zoom and small screens']],
    ['Playwright, Jest', ['Eightfold AI: end-to-end and component tests']],
    ['pytest', ['Eightfold AI: backend tests', 'Candidate Data Transformer: 38 automated tests']],
    ['Node.js, Express.js', ['Car Rental Platform: the server and REST APIs']],
    ['MongoDB', ['Car Rental Platform: the database, with safe booking approval']],
    ['SQL, MySQL', ['LeetCode database problems and database coursework']],
    ['Machine learning', ['VulnScanner AI: a Random Forest classifies server replies']],
    ['Pandas, NumPy', ['VulnScanner AI: preparing the training data']],
    [
      'Security',
      [
        'Car Rental Platform: hashed passwords and protected admin actions',
        'VulnScanner AI',
        'Cisco virtual internship: firewalls, VPNs and intrusion detection',
      ],
    ],
    ['AWS EC2', ['Eightfold AI: debugging and performance work on code that runs there']],
    ['Git, Jira', ['Eightfold AI: code reviews and sprint work']],
    ['Docker', ['Part of my toolkit']],
  ];
  $('chips').innerHTML = K.map((k) => `<button>${k[0]}</button>`).join('');
  const skill = (n) => {
    press($('chips'), n);
    $('used').innerHTML = `<h3>${K[n][0]}</h3>` + K[n][1].map((x) => `<p>${x}</p>`).join('');
  };
  [...$('chips').children].forEach((b, i) => b.addEventListener('click', () => skill(i)));
  skill(0);
}
