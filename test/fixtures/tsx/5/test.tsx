const React = {
  createElement(Component: (props: object) => object, props: object) {
    return Component(props);
  },
};

import { data } from './data';

const Component = (props: object) => ({ data: props });

export default <Component {...data} />;
