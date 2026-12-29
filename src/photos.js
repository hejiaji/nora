function photo(name, title, date, alt) {
  return { src: './photos/' + name + '.jpg', title, date, alt };
}

export const cover = photo('window', 'Window lights', 'July 2016',
  'Nora tucks her paws under her chest beside a window full of city lights.');
export const profile = photo('tilt', 'That little head tilt', 'November 2017',
  'Nora tilts her head, looking up from a red and cream blanket.');
export const kitten = photo('kitten', 'Little Nora', 'August 2015',
  'Nora as a tiny kitten peeking out of a fold of black fabric.');

export const memories = [
  photo('hide', 'Peekaboo', 'July 2016', 'Nora peeks out of a round opening in her gray cat tree.'),
  photo('portrait', 'Those eyes', 'July 2016', 'Nora looks straight at the camera, ears perked up.'),
  photo('lap', 'Working from home', 'May 2016', 'Nora asleep across a lap just below the computer keyboard.'),
  photo('perch', 'A good lookout', 'May 2015', 'Both front paws hang over the edge of her perch.'),
  photo('reach', 'A big stretch', 'May 2016', 'Nora stretches her front paws toward the camera on a flowered quilt.'),
  photo('blanket', 'Under the covers', 'June 2016', 'Nora dozes under a pink and purple blanket.'),
  photo('pink', 'White socks', 'December 2017', 'Nora rests her two white paws side by side on a pink blanket.'),
  photo('cuddle', 'The softest pillow', 'April 2016', 'Nora has fallen asleep with her cheek nestled against an arm.'),
  photo('sofa', 'On top of the sofa', 'December 2017', 'Nora sits on the back of the sofa with her striped tail curled beside her.'),
  photo('tiny', 'Still growing into those ears', 'August 2015', 'Little Nora sits up on a pale pink bedspread.'),
  photo('whisper', 'A little secret', null, 'Nora leans in close to a man’s ear as he takes a selfie.'),
  photo('hug', 'Caught in a cuddle', 'January 2017', 'Nora looks at the camera as a woman hugs her on a turquoise bedspread.'),
  photo('lap-nap', 'Right at home', 'September 2016', 'Nora curls up in a woman’s lap on the blue sofa as she strokes Nora’s head.')
];

export const photos = [cover, profile, kitten, ...memories];
