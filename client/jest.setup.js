// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom/extend-expect";

jest.mock("next/image", () => {
    return function MockImage({ src, alt, ...props }) {
        // ignore Next.js specific props like priority
        const { priority, fill, ...rest } = props;
        return <img src={src} alt={alt} {...rest} />;
    };
});

jest.mock("next/link", () => {
    return ({ children }) => children;
});
