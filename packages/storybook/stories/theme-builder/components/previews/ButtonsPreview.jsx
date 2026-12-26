import { Heading } from '@driponfleek/bankai-ui-typography';
import {
    Button,
    ButtonPrimary,
    ButtonSecondary,
    LinkButton,
    ButtonText,
    ButtonIcon,
    MenuButtonPrimary,
    MenuButtonSecondary,
    SplitButtonPrimary,
    SplitButtonSecondary,
} from '@driponfleek/bankai-ui-buttons';
import {
    BankaiArrowRight,
    BankaiCirclePlus,
    BankaiEdit,
    BankaiTrash,
    BankaiX,
} from '@driponfleek/bankai-ui-icons';

const menuOptions = [
    { renderIcon: BankaiEdit, text: 'Edit', value: 'EDIT' },
    {
        renderIcon: BankaiTrash,
        text: 'Delete',
        isDestructive: true,
        value: 'DELETE',
    },
];

const ButtonsPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__button-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Buttons
            </Heading>
            <div className={`${baseCls}__example-inner`}>
                <ButtonPrimary text="Primary" renderIcon={BankaiCirclePlus} />
                <ButtonPrimary
                    text="Delete"
                    renderIcon={BankaiTrash}
                    isDestructive
                />
                <ButtonSecondary>
                    <ButtonText>Secondary</ButtonText>
                    <ButtonIcon renderIcon={BankaiArrowRight} />
                </ButtonSecondary>
                <ButtonSecondary
                    text="Remove"
                    renderIcon={BankaiX}
                    isDestructive
                />
                <Button text="Default" renderIcon={BankaiCirclePlus} />
                <LinkButton text="Link Button" />
                <MenuButtonPrimary text="Menu…" menuOptions={menuOptions} />
                <MenuButtonSecondary text="Menu…" menuOptions={menuOptions} />
                <SplitButtonPrimary
                    mainButtonProps={{ text: 'Save' }}
                    menuButtonProps={{ 'aria-label': 'More save options' }}
                    menuOptions={menuOptions}
                />
                <SplitButtonSecondary
                    mainButtonProps={{ text: 'Save' }}
                    menuButtonProps={{ 'aria-label': 'More save options' }}
                    menuOptions={menuOptions}
                />
            </div>
        </div>
    );
};

export default ButtonsPreview;
