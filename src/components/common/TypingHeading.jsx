import React from 'react';

function wrapCharacters(children, counter) {
  return React.Children.map(children, (child) => {
    if (typeof child === 'string') {
      return child.split('').map((character, index) => {
        if (/\s/.test(character)) return character;
        const charIndex = counter.current;
        counter.current += 1;
        return <span className="typing-char" style={{ '--char-index': charIndex }} key={`${character}-${index}-${charIndex}`}>{character}</span>;
      });
    }

    if (React.isValidElement(child) && child.type !== 'br') {
      return React.cloneElement(child, {
        children: wrapCharacters(child.props.children, counter),
      });
    }

    return child;
  });
}

export default function TypingHeading({ as: Tag = 'h2', children, className = '', ...props }) {
  return <Tag className={`typing-heading ${className}`.trim()} {...props}>{wrapCharacters(children, { current: 0 })}</Tag>;
}
