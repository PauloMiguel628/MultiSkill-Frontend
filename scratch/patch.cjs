const fs = require('fs');
let code = fs.readFileSync('src/pages/AdminPanel.jsx', 'utf8');

code = code.replace(
  /title: '', description: '', category: '', level: 'beginner', instructor: ''/g,
  "title: '', description: '', category: '', level: 'beginner', instructor: '', isProOnly: false"
);

code = code.replace(
  /category: course\.category,\s*level: course\.level,\s*instructor: course\.instructor/g,
  `category: course.category,
        level: course.level,
        instructor: course.instructor,
        isProOnly: course.isProOnly || false`
);

code = code.replace(
  /<\/select>\s*<\/div>/g,
  `</select>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', gridColumn: '1 / -1' }}>
                  <input
                    type="checkbox"
                    id="isProOnly"
                    checked={formState.isProOnly}
                    onChange={e => setFormState({ ...formState, isProOnly: e.target.checked })}
                    style={{ width: '1.25rem', height: '1.25rem', accentColor: '#8257E5', cursor: 'pointer' }}
                  />
                  <label htmlFor="isProOnly" style={{ cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500 }}>
                    Exclusivo MultiSkill ONE (Pro)
                  </label>
                </div>`
);

code = code.replace(
  /<td>{course\.title}<\/td>/g,
  `<td>
                    {course.title}
                    {course.isProOnly && <span style={{ marginLeft: '0.5rem', background: '#8257E520', color: '#8257E5', padding: '0.1rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 'bold' }}>PRO</span>}
                  </td>`
);

fs.writeFileSync('src/pages/AdminPanel.jsx', code);
